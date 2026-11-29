export interface TrackRhythm {
    bpm: number | null;
    beats: readonly RhythmMark[];
    accents: readonly RhythmMark[];
}

export interface RhythmMark {
    time: number;
    strength: number;
}

export interface AudioFrame {
    loudness: number;
    bands: readonly number[];
}

export const ENVELOPE_RATE = 100;
export const ROUND_SECONDS = 75;

const BAND_WEIGHTS = [1.7, 1.3, 1, 0.8];
const SEARCH_RADIUS = 6;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function peakNear(values: ArrayLike<number>, center: number, radius: number) {
    let peak = clamp(Math.round(center), 0, values.length - 1);
    for (let index = Math.max(0, Math.ceil(center - radius));
        index <= Math.min(values.length - 1, Math.floor(center + radius)); index++) {
        if (values[index] > values[peak]) peak = index;
    }
    return peak;
}

function prefixSums(values: ArrayLike<number>) {
    const sums = new Float64Array(values.length + 1);
    for (let index = 0; index < values.length; index++) sums[index + 1] = sums[index] + values[index];
    return sums;
}

function average(sums: Float64Array, first: number, last: number) {
    const start = Math.max(0, first);
    const end = Math.min(last, sums.length - 1);
    return end > start ? (sums[end] - sums[start]) / (end - start) : 0;
}

function spectralAttacks(frames: readonly AudioFrame[]) {
    const novelty = new Float32Array(frames.length);
    for (let index = 2; index < frames.length - 1; index++) {
        if (frames[index].loudness < -55) continue;
        for (let band = 0; band < BAND_WEIGHTS.length; band++) {
            const current = Math.max(-68, frames[index].bands[band]);
            const before = Math.max(-68, frames[index - 2].bands[band]);
            novelty[index] += BAND_WEIGHTS[band] * Math.min(14, Math.max(0, current - before - 1.2));
        }
    }
    const sums = prefixSums(novelty);
    return Float32Array.from(novelty, (value, index) => {
        const nearby = (novelty[index - 1] ?? 0) + (novelty[index + 1] ?? 0);
        return Math.min(50, Math.max(0, 0.6 * value + 0.2 * nearby - average(sums, index - 24, index + 25)));
    });
}

function estimatePeriod(attacks: Float32Array) {
    if (attacks.length < ENVELOPE_RATE * 3) return null;
    const mean = prefixSums(attacks)[attacks.length] / attacks.length;
    const centered = Float32Array.from(attacks, value => value - mean);
    const power = centered.reduce((sum, value) => sum + value * value, 0);
    if (power < 1) return null;
    const correlation = new Float64Array(301);
    for (let lag = 28; lag < correlation.length; lag++) {
        let total = 0;
        for (let index = lag; index < centered.length; index++) total += centered[index] * centered[index - lag];
        correlation[lag] = total / power;
    }

    // Repeated peaks favor a steady pulse over an isolated pair of transients.
    let bestLag = 0;
    let bestScore = -Infinity;
    for (let lag = 30; lag <= 100; lag++) {
        const value = correlation[lag];
        if (value < 0.09 || value < correlation[lag - 1] || value < correlation[lag + 1]) continue;
        const twice = correlation[peakNear(correlation, lag * 2, 2)];
        const threeTimes = correlation[peakNear(correlation, lag * 3, 2)];
        const repeat = 0.45 * value + 0.35 * twice + 0.20 * threeTimes;
        if (repeat < 0.115) continue;
        const phase = estimatePhase(attacks, lag);
        // A half-time grid can align with only the strongest hits and miss the beats
        // between them. Include how much of the rhythmic activity the grid captures.
        const alignment = phase.score / (4 * mean) * Math.sqrt(60 / lag);
        const score = repeat + 0.07 * alignment;
        if (score > bestScore) {
            bestScore = score;
            bestLag = lag;
        }
    }
    if (!bestLag) return null;
    const left = correlation[bestLag - 1], middle = correlation[bestLag], right = correlation[bestLag + 1];
    const curvature = left - 2 * middle + right;
    return bestLag + (curvature < 0 ? 0.5 * (left - right) / curvature : 0);
}

function estimatePhase(attacks: Float32Array, period: number) {
    let bestPhase = 0, bestScore = -1;
    for (let phase = 0; phase < period; phase++) {
        let score = 0;
        for (let beat = phase; beat < attacks.length - 2; beat += period) {
            const index = Math.round(beat);
            score += 2 * attacks[index] + (attacks[index - 1] ?? 0) + attacks[index + 1];
        }
        score /= (attacks.length - phase) / period;
        if (score > bestScore) {
            bestScore = score;
            bestPhase = phase;
        }
    }
    return { phase: bestPhase, score: bestScore };
}

function refinePulse(attacks: Float32Array, estimate: number) {
    // The fractional period matters: even a sub-frame error accumulates over the round.
    let period = estimate, phase = 0, bestScore = -1;
    for (let delta = -0.8; delta <= 0.81; delta += 0.1) {
        const candidate = estimate + delta;
        const { phase: offset, score } = estimatePhase(attacks, candidate);
        if (score > bestScore) {
            period = candidate;
            phase = offset;
            bestScore = score;
        }
    }
    return { period, phase };
}

function loudnessAccents(frames: readonly AudioFrame[]) {
    const sums = prefixSums(frames.map(frame => frame.loudness));
    const candidates: RhythmMark[] = [];
    for (let index = 12; index < frames.length - 5; index++) {
        const after = average(sums, index, index + 5);
        const before = average(sums, index - 12, index - 3);
        const rise = after - before;
        const audibleRise = rise * clamp((after + 44) / 20, 0, 1);
        if (rise >= 5 && audibleRise >= 4) {
            const strength = clamp((audibleRise - 4) / 13, 0.08, 1);
            candidates.push({ time: index / ENVELOPE_RATE, strength });
        }
    }
    // One accent per transient, including when the rise spans several adjacent frames.
    const selected: RhythmMark[] = [];
    for (const candidate of candidates) {
        const last = selected[selected.length - 1];
        if (!last || candidate.time - last.time >= 0.22) selected.push(candidate);
        else if (candidate.strength > last.strength) selected[selected.length - 1] = candidate;
    }
    return selected;
}

export function detectRhythm(frames: readonly AudioFrame[]): TrackRhythm {
    const attacks = spectralAttacks(frames);
    const accents = loudnessAccents(frames);
    const estimate = estimatePeriod(attacks);
    if (estimate === null) return { bpm: null, beats: [], accents };
    const { period, phase } = refinePulse(attacks, estimate);
    const beats: RhythmMark[] = [];
    for (let beat = phase; beat < frames.length; beat += period) {
        const peak = peakNear(attacks, beat, SEARCH_RADIUS);
        const grid = Math.min(frames.length - 1, Math.round(beat));
        const attack = attacks[peak];
        if (Math.max(frames[grid].loudness, frames[peak].loudness) < -45) continue;
        const position = attack >= 4 ? peak : beat;
        beats.push({ time: position / ENVELOPE_RATE, strength: Math.min(1, attack / 28) });
    }
    return { bpm: Math.round(6000 / period), beats, accents };
}


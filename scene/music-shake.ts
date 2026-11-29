import type { RhythmMark, TrackRhythm } from "../audio/rhythm";

export interface CameraOffset {
    x: number;
    y: number;
}

const STRENGTH = 1.8;

function recoil(marks: readonly RhythmMark[], time: number, duration: number, base: number, gain: number) {
    let low = 0, high = marks.length;
    while (low < high) {
        const middle = (low + high) >>> 1;
        if (marks[middle].time <= time) low = middle + 1;
        else high = middle;
    }
    const mark = marks[low - 1];
    if (!mark || time - mark.time >= duration) return undefined;
    const age = time - mark.time;
    const amplitude = (base + gain * mark.strength) * (1 - age / duration) ** 2;
    const side = Math.floor(mark.time * 100) % 2 === 0 ? 1 : -1;
    return {
        x: side * amplitude * Math.cos(age * 53),
        y: -0.53 * amplitude * Math.cos(age * 43),
    };
}

export function musicShake(rhythm: TrackRhythm | undefined, time: number | undefined): CameraOffset | undefined {
    if (!rhythm || time === undefined) return undefined;
    const beat = recoil(rhythm.beats, time, 0.17, 2.5, 1.9);
    const accent = recoil(rhythm.accents, time, 0.23, 3, 11);
    if (!beat && !accent) return undefined;
    return {
        x: Math.max(-24, Math.min(24, ((beat?.x ?? 0) + (accent?.x ?? 0)) * STRENGTH)),
        y: Math.max(-15, Math.min(15, ((beat?.y ?? 0) + (accent?.y ?? 0)) * STRENGTH)),
    };
}

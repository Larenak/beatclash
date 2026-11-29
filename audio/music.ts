import type { Track } from "./tracks";

const EFFECTS = {
    pickup: asset("../assets/audio/pickup.mp3"),
    hit: asset("../assets/audio/hit.mp3"),
    shield: asset("../assets/audio/shield.mp3"),
    breach: asset("../assets/audio/breach.mp3"),
    win: asset("../assets/audio/win.mp3"),
};
type Effect = keyof typeof EFFECTS;

export class RoundAudio {
    private readonly player: AudioPlayer;
    private stalledFor = 0;
    private measuredTime = 0;
    private nextCorrection = 0;
    private readonly effects: AudioPlayer[] = [];
    private readonly finished: () => void;
    private muted: boolean;

    constructor(track: Track, muted: boolean, finished: () => void, prepared?: AudioPlayer) {
        this.finished = finished;
        this.muted = muted;
        this.player = prepared ?? new AudioPlayer(track.source);
        this.player.volume = muted ? 0 : 1;
        this.player.addEventListener("completed", this.finished);
    }

    play() {
        this.stalledFor = 0;
        this.player.play();
        this.player.volume = this.muted ? 0 : 1;
    }

    sync(seconds: number) {
        if (!this.duration || !this.player.playing || seconds < this.nextCorrection) return;
        this.nextCorrection = seconds + 1;
        if (Math.abs(this.player.time - seconds) > 0.25) this.player.time = seconds;
    }

    pause() {
        this.player.pause();
        this.stopEffects();
    }

    dispose() {
        this.player.removeEventListener("completed", this.finished);
        this.player.stop();
        this.stopEffects();
    }

    setMuted(muted: boolean) {
        this.muted = muted;
        this.player.volume = muted ? 0 : 1;
        if (muted) this.stopEffects();
    }

    effect(kind: Effect) {
        if (this.muted) return;
        const active = this.effects.filter((effect) => effect.playing);
        this.effects.length = 0;
        this.effects.push(...active);
        if (this.effects.length >= 6) this.effects.shift()?.stop();
        const effect = new AudioPlayer(EFFECTS[kind]);
        effect.volume = 0.62;
        this.effects.push(effect);
        effect.play();
    }

    get duration() {
        const duration = this.player.duration;
        return Number.isFinite(duration) && duration > 0 ? duration : undefined;
    }

    shakeTime(elapsed: number): number | undefined {
        if (!this.player.playing) return undefined;
        if (device.platform === "desktop" && this.measuredTime === 0) return elapsed;
        const reported = this.player.time;
        return Number.isFinite(reported) && reported >= 0 ? reported : undefined;
    }

    get needsRetry() {
        // The desktop runtime plays audio without reporting playback position.
        return device.platform !== "desktop" && this.stalledFor >= 1.2;
    }

    monitor(dt: number) {
        const reported = this.player.time;
        if (reported > this.measuredTime) {
            this.stalledFor = 0;
            this.measuredTime = reported;
        } else {
            this.stalledFor += dt;
        }
    }

    private stopEffects() {
        for (const effect of this.effects) effect.stop();
        this.effects.length = 0;
    }
}

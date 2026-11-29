import type { BattleEngine } from "./match";
import type { Dancer, MixRun } from "./types";
import { arenaFree, arenaInZone } from "./world";

export function mixMultiplier(streak: number) {
    return Math.min(5, 1 + Math.floor(streak / 2));
}

export function mixProgress(run: MixRun, now: number) {
    return Math.max(0, Math.min(1, (now - run.opensAt) / run.duration));
}

export function startSweep(time: number, streak: number, random: () => number): MixRun {
    return {
        opensAt: time + 0.27,
        duration: 1.58 - Math.min(streak, 8) * 0.065,
        target: 0.34 + random() * 0.33,
        streak,
    };
}

export const MIX_HALF_WINDOW = 0.12;

export function mixAction(this: BattleEngine, actor: Dancer): "start" | "hit" | "miss" | null {
    if (!this.started || this.ended || actor.moving || !arenaFree(actor) || !arenaInZone(actor)) return null;
    const run = actor.mix;
    if (!run) {
        actor.mix = startSweep(this.elapsed, 0, this.rand);
        return "start";
    }
    if (this.elapsed < run.opensAt) return null;
    const hit = Math.abs(mixProgress(run, this.elapsed) - run.target) <= MIX_HALF_WINDOW;
    this.resolveMix(actor, hit);
    return hit ? "hit" : "miss";
}

export function resolveMix(this: BattleEngine, actor: Dancer, hit: boolean) {
    const run = actor.mix;
    if (!run) return;
    if (hit) {
        const points = 5 * mixMultiplier(run.streak);
        actor.score += points;
        this.feedback("mixHit", "+" + points, actor, "#a4ff77", 0.57);
        const tier = mixMultiplier(run.streak + 1);
        if (tier > mixMultiplier(run.streak)) {
            this.events.push({
                type: "mixTier", text: "", x: actor.x, y: actor.y, tier, actorId: actor.id,
                color: actor.id === "player" ? "#66f1d8" : "#ff89b5", ttl: 0.68, total: 0.68,
            });
        }
    } else {
        this.feedback("mixMiss", run.streak ? "Серия сбита" : "Мимо", actor, "#ffc779", 0.65);
    }
    actor.mix = startSweep(this.elapsed, hit ? run.streak + 1 : 0, this.rand);
}

export function interruptMix(this: BattleEngine, actor: Dancer, showFeedback = false) {
    if (!actor.mix) return;
    actor.mix = null;
    if (showFeedback) this.feedback("mixBreak", "Микс сбит!", actor, "#ff889c", 0.85);
}

export function updateMix(this: BattleEngine, actor: Dancer) {
    const run = actor.mix;
    if (!run) return;
    if (!arenaFree(actor) || !actor.inZone) {
        this.interruptMix(actor, true);
    } else if (this.elapsed >= run.opensAt + run.duration) {
        this.resolveMix(actor, false);
    }
}

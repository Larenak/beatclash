import type { BattleEngine } from "./match";
import type { Dancer } from "./types";
import { directions } from "../network/protocol";
import type { RoundAction, StepMessage } from "../network/protocol";

export function seededRandom(seed: number) {
    return () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    };
}

export function applyRoundAction(match: BattleEngine, actor: Dancer, action: RoundAction) {
    if (action === "mix") match.towerAction(actor);
    else if (action === "place") match.placeTowerBlock(actor);
    else if (typeof action === "object") match.placeTowerBlock(actor, action.viewedAt);
    else match.useSlot(action, actor);
}

export function applyInputStep(match: BattleEngine, previous: number, step: StepMessage) {
    if (step.frame <= previous) return previous;
    const dancers = [match.player, match.bot];
    step.actions.forEach((actions, seat) => {
        for (const action of actions) {
            applyRoundAction(match, dancers[seat], action);
        }
    });
    const host = directions(step.masks[0]), guest = directions(step.masks[1]);
    for (let frame = previous; frame < step.frame; frame++) match.update(1 / 60, host, guest);
    return step.frame;
}

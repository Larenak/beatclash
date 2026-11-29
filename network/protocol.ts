import type { BattleEngine } from "../game/match";

export type Seat = "host" | "guest";
export type RoundAction = "mix" | "place" | 0 | 1 | { type: "place"; viewedAt: number };

export function isRoundAction(action: unknown): action is RoundAction {
    if (action === "mix" || action === "place" || action === 0 || action === 1) return true;
    return action !== null && typeof action === "object" && "type" in action && action.type === "place" &&
        "viewedAt" in action && typeof action.viewedAt === "number" && Number.isFinite(action.viewedAt) && action.viewedAt >= 0;
}
export interface RoomState {
    code: string;
    guest: boolean;
    hostReady: boolean;
    guestReady: boolean;
    track: { name: string; duration: number; revision: number; catalogId?: string } | null;
    startsIn: number | null;
    round: RoundSnapshot | null;
    lockstep?: boolean;
    timedPlacement?: boolean;
    finished?: boolean;
}
export type StepMessage = { type: "step"; frame: number; masks: [number, number]; actions: [RoundAction[], RoundAction[]] };
export type WireMessage = StepMessage | { type: "start"; seed: number } | { type: "stop" };

export function directions(mask: number) {
    return { up: !!(mask & 1), down: !!(mask & 2), left: !!(mask & 4), right: !!(mask & 8) };
}
export type RoundSnapshot = Pick<BattleEngine, "player" | "bot" | "elapsed" | "duration" | "ended" |
    "hazards" | "throws" | "pickups" | "itemEffects" | "events" | "wallBreak" | "wallHoles" | "goosePasses">;

import type { BattleEngine } from "../game/match";

export type Seat = "host" | "guest";
export type RoundAction = "mix" | 0 | 1;
export interface RoomState {
    code: string;
    guest: boolean;
    hostReady: boolean;
    guestReady: boolean;
    track: { name: string; duration: number; revision: number } | null;
    startsIn: number | null;
    round: RoundSnapshot | null;
}
export type RoundSnapshot = Pick<BattleEngine, "player" | "bot" | "elapsed" | "duration" | "ended" |
    "hazards" | "throws" | "pickups" | "events" | "wallBreak" | "wallHoles" | "goosePasses">;

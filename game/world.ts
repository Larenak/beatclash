import type { ArenaEffectItem, Dancer, DancerId, Point } from "./types";

export const ARENA_SIZE = { width: 960, height: 522 };
export const WALK = { left: 70, right: 890, top: 193, bottom: 485 };
export const FLOOR_START = 280;
export const PLAYER_SPEED = 177;
export const BOT_SPEED = 123;
export const BOT_CONTEST_SPEED = 170;
export const VERTICAL_SPEED_RATIO = 0.81;

export const ARENA_DECKS = [
    {
        x: 278,
        y: 225
    },
    {
        x: 682,
        y: 225
    }
];
export const TOWER_SITES = {
    player: { x: 157, y: 324 },
    bot: { x: 803, y: 324 },
};
export const AUDIENCE_SPOTS = [
    { x: 45, y: 324 }, { x: 48, y: 397 }, { x: 47, y: 469 },
    { x: 140, y: 509 }, { x: 271, y: 508 }, { x: 410, y: 510 },
    { x: 551, y: 510 }, { x: 690, y: 508 }, { x: 829, y: 509 },
    { x: 913, y: 470 }, { x: 912, y: 398 }, { x: 916, y: 327 },
];
export const GIFT_POINTS = 30;
export const GIFT_FLIGHT = 1.05;
export const GIFT_LIFETIME = 5.8;
export const PICKUP_RADIUS = 30;
export const ARENA_GOOSE_WALL_Y = 100;
export const ARENA_HOLE_LIFETIME = 4;
export const ARENA_GOOSE_HEIGHT = 92;
export const ARENA_CRACK_TIME = 0.44;
export const ARENA_EMERGE_TIME = 0.36;
export const ARENA_EMERGE_DEPTH = 9;
export const ARENA_DROP_TIME = 0.78;
export const ARENA_ITEM_NAMES = {
    cross: "Крест",
    goose: "Гусь",
    hammer: "Кувалда",
    tornado: "Торнадо",
    banana: "Банановая кожура",
};

export function randomWalkPoint(random: () => number): Point {
    return {
        x: WALK.left + random() * (WALK.right - WALK.left),
        y: WALK.top + random() * (WALK.bottom - WALK.top),
    };
}

export function isArenaEffectItem(kind: string): kind is ArenaEffectItem {
    return kind === "tornado" || kind === "banana";
}
export const arenaClamp = (value: number, min: number, max: number)=>Math.min(max, Math.max(min, value));
export const arenaDistance = (a: Point, b: Point)=>Math.hypot(a.x - b.x, (a.y - b.y) / 0.73);
export const arenaInZone = (p: Point)=>ARENA_DECKS.some((deck)=>((p.x - deck.x) / 78) ** 2 + ((p.y - deck.y) / 27) ** 2 <= 1);
export const travelDistance = (a: Point, b: Point) => Math.hypot(a.x - b.x, (a.y - b.y) / VERTICAL_SPEED_RATIO);
export const arenaFree = (actor: Dancer)=>actor.stun <= 0 && actor.air <= 0;
export function arenaDancer(id: DancerId): Dancer {
    return {
        id,
        x: id === "player" ? 330 : 630,
        y: 218,
        facing: "down",
        score: 0,
        slots: [
            null,
            null
        ],
        moving: false,
        inZone: false,
        stun: 0,
        air: 0,
        shield: 0,
        attack: 0,
        attackType: "punch",
        cooldown: 0,
        cooldownTotal: 0,
        tower: { blocks: [], moving: null, sweepStartedAt: 0, state: "ready", points: 0, lockedUntil: 0 },
    };
}

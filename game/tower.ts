import type { BattleEngine } from "./match";
import type { Dancer, Tower, TowerBlock, TowerSweep } from "./types";
import { TOWER_SITES, arenaDistance, arenaFree, arenaInZone } from "./world";

export const TOWER_BASE: TowerBlock = { x: 0, y: 0, width: 68, depth: 42 };
export const TOWER_PUNCH_RANGE = 58;
export const TOWER_REBUILD_DELAY = 5;
const MAX_PLACEMENT_DELAY = 0.5;

export function towerTop(tower: Tower): TowerBlock {
    return tower.blocks[tower.blocks.length - 1] ?? TOWER_BASE;
}

export function towerMovingBlock(tower: Tower, sweep: TowerSweep): TowerBlock {
    const support = towerTop(tower);
    const extent = sweep.axis === "x" ? Math.max(23, support.width * 1.32) : Math.max(18, support.depth * 1.32);
    const offset = Math.round((1 - 2 * Math.abs(1 - sweep.phase)) * extent);
    return { ...support, [sweep.axis]: support[sweep.axis] + offset };
}

export function towerNextPoints(tower: Tower) {
    return 5 * (tower.blocks.length + 1);
}

function nextSweep(random: () => number): TowerSweep {
    return { axis: random() < 0.5 ? "x" : "y", phase: random() < 0.5 ? 0 : 1 };
}

function sweepLegTime(tower: Tower) {
    return 1.48 - Math.min(tower.blocks.length, 12) * 0.035;
}

export function startTower(this: BattleEngine, actor: Dancer) {
    const tower = actor.tower;
    if (actor.moving || !arenaFree(actor) || !arenaInZone(actor) || tower.lockedUntil > this.elapsed ||
        (tower.state !== "ready" && tower.state !== "paused")) return false;
    tower.moving ??= nextSweep(this.rand);
    tower.sweepStartedAt = this.elapsed;
    tower.state = "building";
    actor.facing = "down";
    return true;
}

export function placeTowerBlock(this: BattleEngine, actor: Dancer, viewedAt = this.elapsed) {
    const tower = actor.tower;
    if (tower.state !== "building" || !tower.moving || !arenaFree(actor)) return false;
    if (viewedAt < tower.sweepStartedAt || viewedAt > this.elapsed) return false;
    const support = towerTop(tower);
    // Rewind only the currently visible sweep. A delayed tap cannot place the next block.
    const delay = Math.min(this.elapsed - viewedAt, MAX_PLACEMENT_DELAY);
    const phase = delay > 0 ? (tower.moving.phase + 2 - delay / sweepLegTime(tower)) % 2 : tower.moving.phase;
    const block = towerMovingBlock(tower, { axis: tower.moving.axis, phase });
    const x = Math.max(support.x, block.x);
    const y = Math.max(support.y, block.y);
    const width = Math.min(support.x + support.width, block.x + block.width) - x;
    const depth = Math.min(support.y + support.depth, block.y + block.depth) - y;
    const site = { ...TOWER_SITES[actor.id], id: actor.id };
    if (width <= 0 || depth <= 0) {
        tower.state = "failed";
        tower.moving = null;
        this.feedback("towerMiss", "Мимо! Ударь свою башню", site, "#ffc779", 1.4);
        return true;
    }
    const points = towerNextPoints(tower);
    tower.blocks.push({ x, y, width, depth });
    tower.points += points;
    actor.score += points;
    tower.moving = nextSweep(this.rand);
    tower.sweepStartedAt = this.elapsed;
    this.feedback("towerPlace", "+" + points, site, "#a4ff77", 0.65);
    return true;
}

export function pauseTower(this: BattleEngine, actor: Dancer, showFeedback = false) {
    if (actor.tower.state !== "building") return;
    actor.tower.state = "paused";
    if (showFeedback) this.feedback("towerPause", "Стройка прервана", actor, "#ffc779");
}

export function updateTower(actor: Dancer, dt: number) {
    const tower = actor.tower;
    if (tower.state !== "building" || !tower.moving) return;
    tower.moving.phase = (tower.moving.phase + dt / sweepLegTime(tower)) % 2;
}

export function towerPunchTarget(actor: Dancer, rival: Dancer) {
    let target: Dancer | undefined;
    let nearest = TOWER_PUNCH_RANGE;
    for (const owner of [actor, rival]) {
        const tower = owner.tower;
        if (!tower.blocks.length && (owner !== actor || tower.state !== "failed")) continue;
        const distance = arenaDistance(actor, TOWER_SITES[owner.id]);
        if (distance > nearest) continue;
        target = owner;
        nearest = distance;
    }
    return target;
}

export function breakTower(this: BattleEngine, actor: Dancer, owner: Dancer) {
    const tower = owner.tower;
    const own = actor === owner;
    const lost = own ? 0 : Math.min(owner.score, tower.points);
    owner.score -= lost;
    owner.tower = {
        blocks: [], moving: null, sweepStartedAt: 0, state: "ready", points: 0,
        lockedUntil: own ? 0 : this.elapsed + TOWER_REBUILD_DELAY,
    };
    const site = { ...TOWER_SITES[owner.id], id: owner.id };
    const text = own ? "Башня сброшена" : lost ? "Серия сбита −" + lost : "Серия сбита";
    this.feedback("towerBreak", text, site, "#ff889c", 1.2).towerBlocks = tower.blocks;
}

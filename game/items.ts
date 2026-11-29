import type { BattleEngine } from "./match";
import { TOWER_PUNCH_RANGE, towerPunchTarget } from "./tower";
import { ARENA_ITEM_NAMES, GIFT_POINTS, PICKUP_RADIUS, PLAYER_SPEED, TOWER_SITES, VERTICAL_SPEED_RATIO, WALK,
    arenaClamp, arenaDistance, arenaFree, isArenaEffectItem, randomWalkPoint } from "./world";
import type { Dancer, DancerId, Point } from "./types";

const ITEM_FLIGHT_TIME = 0.4;
const TORNADO_PULL_SPEED = PLAYER_SPEED * (1.75 / 1.5);
const TORNADO_DAMAGE_PER_SECOND = 10;
const BANANA_STUN = 2;
const BANANA_DAMAGE = 20;
export const CROSS_DURATION = 5;
export const TORNADO_DURATION = 3;
export const TORNADO_RADIUS = 38;
export const BANANA_RADIUS = 23;

export function perform(this: BattleEngine, actor: Dancer, rival: Dancer, slot: number | null) {
    if (!arenaFree(actor) || actor.cooldown > 0) return false;
    const item = slot === null ? null : actor.slots[slot];
    const distance = arenaDistance(actor, rival);
    if (item === "hammer" && distance > 76) {
        actor.cooldown = actor.cooldownTotal = 0.28;
        this.feedback("miss", "Подойди ближе", actor, "#f4c789");
        return false;
    }
    actor.attackType = item ?? "punch";
    actor.attack = item === "hammer" ? 0.45 : 0.24;
    actor.cooldown = actor.cooldownTotal = item ? 0.65 : 1.08;
    if (slot !== null && item) {
        actor.slots[slot] = null;
        if (!isArenaEffectItem(item)) {
            this.events.push({ type: "discard", text: "", x: actor.x, y: actor.y, actorId: actor.id,
                item, ttl: 1.4, total: 1.4, color: "#ffdf84" });
        }
    }
    if (item === "cross") {
        actor.shield = CROSS_DURATION;
        this.feedback("shield", `Щит · ${CROSS_DURATION} с`, actor, "#ffe28a");
    } else if (item === "goose") {
        this.launchGoose(actor, rival);
    } else if (item === "tornado" || item === "banana") {
        const target = item === "tornado" ? randomWalkPoint(this.rand) : rival;
        this.flight(item, actor, target, ITEM_FLIGHT_TIME, actor.id);
    } else {
        const tower = item === null ? towerPunchTarget(actor, rival) : undefined;
        if (tower) {
            const site = TOWER_SITES[tower.id];
            const dx = site.x - actor.x, dy = site.y - actor.y;
            actor.facing = Math.abs(dx) > Math.abs(dy) ? dx >= 0 ? "right" : "left" : dy >= 0 ? "down" : "up";
            this.breakTower(actor, tower);
            return true;
        }
        if (distance > (item === "hammer" ? 76 : TOWER_PUNCH_RANGE) || rival.air > 0) return true;
        const dx = rival.x - actor.x;
        const dy = rival.y - actor.y;
        actor.facing = Math.abs(dx) > Math.abs(dy) ? dx >= 0 ? "right" : "left" : dy >= 0 ? "down" : "up";
        if (this.blocked(rival)) return true;
        this.pauseTower(rival, true);
        rival.moving = false;
        if (item === "hammer") {
            rival.air = 5;
            this.feedback("air", "В полёт!", rival, "#ffc6ff");
        } else {
            rival.stun = 1;
            const length = Math.hypot(dx, dy) || 1;
            rival.x = arenaClamp(rival.x + dx / length * 25, WALK.left, WALK.right);
            rival.y = arenaClamp(rival.y + dy / length * 18, WALK.top, WALK.bottom);
            this.feedback("stun", "Оглушение", rival, "#ffbf67");
        }
    }
    return true;
}
export function blocked(this: BattleEngine, actor: Dancer) {
    if (actor.shield <= 0) return false;
    this.feedback("block", "Блок!", actor, "#fee68b");
    return true;
}

function tornadoTime(landedAt: number, elapsed: number, dt: number) {
    return Math.max(0, Math.min(elapsed, landedAt + TORNADO_DURATION) - Math.max(elapsed - dt, landedAt));
}

export function advanceItemEffects(this: BattleEngine, dt: number, destinations: Record<DancerId, Point | undefined>) {
    for (const effect of this.itemEffects) {
        if (effect.kind !== "tornado") continue;
        const rival = effect.owner === "player" ? this.bot : this.player;
        const activeTime = tornadoTime(effect.landedAt, this.elapsed, dt);
        if (activeTime <= 0 || rival.shield > 0) continue;
        // Apply the pull to the running destination before enforcing the arena bounds.
        const position = destinations[rival.id] ?? rival;
        const dx = effect.x - position.x;
        const dy = effect.y - position.y;
        const distance = Math.hypot(dx, dy / VERTICAL_SPEED_RATIO);
        if (distance <= 0) continue;
        const pull = Math.min(1, TORNADO_PULL_SPEED * activeTime / distance);
        const x = position.x + dx * pull;
        const y = position.y + dy * pull;
        destinations[rival.id] = { x, y };
        this.pauseTower(rival, true);
        rival.x = arenaClamp(x, WALK.left, WALK.right);
        rival.y = arenaClamp(y, WALK.top, WALK.bottom);
        rival.moving ||= distance * pull > 0.005 && arenaFree(rival);
    }

    this.itemEffects = this.itemEffects.filter((effect) => {
        const rival = effect.owner === "player" ? this.bot : this.player;
        if (effect.kind === "banana") {
            const owner = effect.owner === "player" ? this.player : this.bot;
            const target = [rival, owner].find(actor => actor.air <= 0 && arenaDistance(actor, effect) <= BANANA_RADIUS);
            if (!target) return true;
            if (!this.blocked(target)) {
                this.pauseTower(target, true);
                target.stun = Math.max(target.stun, BANANA_STUN);
                target.moving = false;
                const damage = Math.min(target.score, BANANA_DAMAGE);
                target.score -= damage;
                this.feedback("slip", damage ? "−" + damage : "Поскользнулся!", target, "#ffce67");
            }
            return false;
        }

        const activeTime = tornadoTime(effect.landedAt, this.elapsed, dt);
        if (activeTime > 0 && rival.shield <= 0 && rival.air <= 0 && arenaDistance(rival, effect) <= TORNADO_RADIUS) {
            effect.damageProgress += TORNADO_DAMAGE_PER_SECOND * activeTime;
            const damage = Math.floor(effect.damageProgress + 1e-9);
            effect.damageProgress -= damage;
            rival.score = Math.max(0, rival.score - damage);
        }
        return this.elapsed + 1e-9 < effect.landedAt + TORNADO_DURATION;
    });
}

export function collectItems(this: BattleEngine, dt: number) {
    this.pickups = this.pickups.filter((item)=>{
        item.time -= dt;
        if (item.time <= 0) return false;
        let winner: Dancer | null = null;
        let min = PICKUP_RADIUS;
        for (const actor of [
            this.player,
            this.bot
        ]){
            if (!arenaFree(actor) || !actor.slots.includes(null)) continue;
            const d = arenaDistance(actor, item);
            if (d < min) {
                winner = actor;
                min = d;
            }
        }
        if (!winner) return true;
        winner.slots[winner.slots.indexOf(null)] = item.kind;
        winner.score += GIFT_POINTS;
        this.feedback("pickup", ARENA_ITEM_NAMES[item.kind] + " +" + GIFT_POINTS, winner, "#ffd67a");
        return false;
    });
}

import type { BattleEngine } from "./match";
import { mixMultiplier, mixProgress } from "./mix";
import type { Dancer, Hazard, Item, Point } from "./types";
import { ARENA_DECKS, BOT_CONTEST_SPEED, BOT_SPEED, GIFT_LIFETIME, GIFT_POINTS, PICKUP_RADIUS, PLAYER_SPEED,
    VERTICAL_SPEED_RATIO, WALK, arenaClamp, arenaDistance, arenaFree, travelDistance } from "./world";

const ITEM_VALUE: Record<Item, number> = { cross: 8, hammer: 16, goose: 20 };

function bestGift(match: BattleEngine, challenge: boolean) {
    const { bot, player } = match;
    if (!bot.slots.includes(null)) return;
    const candidates = match.pickups.map(({ x, y, kind, time }) => ({ x, y, kind, landsIn: 0, expiresIn: time }));
    for (const flight of match.throws) {
        if (flight.item) candidates.push({
            x: flight.toX, y: flight.toY, kind: flight.item,
            landsIn: flight.time, expiresIn: flight.time + GIFT_LIFETIME,
        });
    }
    const ownTier = mixMultiplier(bot.mix?.streak ?? 0);
    const rivalTier = mixMultiplier(player.mix?.streak ?? 0);
    let destination: Point | undefined;
    let best = 0;
    for (const item of candidates) {
        const botETA = Math.max(0, (travelDistance(bot, item) - PICKUP_RADIUS) / BOT_CONTEST_SPEED);
        if (item.expiresIn <= botETA) continue;
        const playerETA = Math.max(0, (travelDistance(player, item) - PICKUP_RADIUS) / PLAYER_SPEED)
            + Math.max(player.stun, player.air) + (player.mix ? 0.15 * rivalTier : 0);
        const win = player.slots.includes(null)
            ? 1 / (1 + Math.exp((Math.max(botETA, item.landsIn) - Math.max(playerETA, item.landsIn)) / 0.45))
            : 1;
        const value = GIFT_POINTS + ITEM_VALUE[item.kind] + (challenge && item.kind !== "cross" ? 5 * rivalTier : 0);
        const cost = bot.mix ? 11 * botETA + 8 * (ownTier - 1) : 0;
        const utility = win * value - cost;
        if (utility <= best) continue;
        best = utility;
        destination = item;
    }
    return destination;
}

function dodge(bot: Dancer, hazard: Hazard): Point {
    let destination: Point = bot;
    let best = -1;
    for (const angle of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
        const point = {
            x: arenaClamp(bot.x + Math.cos(angle) * (hazard.radius + 30), WALK.left, WALK.right),
            y: arenaClamp(bot.y + Math.sin(angle) * (hazard.radius + 30) * VERTICAL_SPEED_RATIO, WALK.top, WALK.bottom),
        };
        const safety = Math.hypot(point.x - hazard.x, (point.y - hazard.y) / 0.62);
        if (safety > best) {
            best = safety;
            destination = point;
        }
    }
    return destination;
}

export function updateBot(this: BattleEngine, dt: number) {
    const { bot, player } = this;
    if (!arenaFree(bot)) {
        bot.moving = false;
        return;
    }

    if (this.elapsed >= this.nextBotThink) {
        this.nextBotThink = this.elapsed + 0.18;
        const hazard = this.hazards.find((h) =>
            h.botDodges && h.owner !== "bot" && h.time < 0.72 && this.inBlast(bot, h, 1.12));
        const challenge = player.mix !== null && arenaFree(player) && player.shield <= 0 &&
            (player.score > bot.score + 18 || (player.mix.streak >= 3 && player.score >= bot.score - 10));
        const distance = arenaDistance(bot, player);

        if (this.elapsed >= this.nextBotAction) {
            const action = bot.slots.findIndex((item) =>
                (item === "cross" && bot.shield <= 0 && (hazard || distance < 95)) ||
                (item === "goose" && challenge) ||
                (item === "hammer" && distance <= 76 && player.shield <= 0 && arenaFree(player)));
            if (action >= 0) this.perform(bot, player, action);
            else if (distance < 47 && player.shield <= 0 && arenaFree(player) && bot.slots.includes(null)) {
                this.perform(bot, player, bot.slots.indexOf(null));
            }
            this.nextBotAction = this.elapsed + 0.55 + this.rand() * 0.47 + (bot.attack > 0 ? 0.82 : 0);
        }

        const targetDeck = bot.x < 480 ? ARENA_DECKS[0] : ARENA_DECKS[1];
        const holdingPosition = challenge && (distance < 41 || bot.slots.includes("goose"));
        const escape = hazard && bot.shield <= 0 ? dodge(bot, hazard) : undefined;
        const gift = escape ? undefined : bestGift(this, challenge);
        this.botContesting = Boolean(gift);
        this.botDestination = escape ?? gift ?? (challenge ? (holdingPosition ? bot : player) : (bot.mix ? bot : targetDeck));
    }

    const dx = this.botDestination.x - bot.x;
    const dy = (this.botDestination.y - bot.y) / VERTICAL_SPEED_RATIO;
    const distance = Math.hypot(dx, dy);
    if (distance > 2) {
        const speed = this.botContesting ? BOT_CONTEST_SPEED : BOT_SPEED;
        this.move(bot, dx / distance, dy / distance, Math.min(speed, distance / dt), dt);
        return;
    }

    bot.moving = false;
    if (this.botContesting) return;
    if (!bot.mix) {
        this.mixAction(bot);
    } else if (mixProgress(bot.mix, this.elapsed) >= bot.mix.target) {
        this.resolveMix(bot, this.rand() < 0.86);
    }
}

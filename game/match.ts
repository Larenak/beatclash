import { updateBot } from "./bot";
import { advanceFlights, advanceGeese, advanceHazards, flight, inBlast, launchGoose, nextGift, throwGift, throwHazard } from "./crowd";
import { advanceItemEffects, blocked, collectItems, perform } from "./items";
import { breakTower, pauseTower, placeTowerBlock, startTower, towerPunchTarget, updateTower } from "./tower";
import { ARENA_DECKS, AUDIENCE_SPOTS, PLAYER_SPEED, VERTICAL_SPEED_RATIO, WALK, arenaClamp, arenaDancer, arenaFree, arenaInZone, isArenaEffectItem } from "./world";
import type { ArenaItemEffect, Dancer, DancerId, Flight, GoosePass, Hazard, Item, MatchEvent, MatchInput, Pickup, WallBreak, WallHole } from "./types";

const GIFT_INTERVAL = 7;
const HAZARD_INTERVAL = 4;

export class BattleEngine {
    player = arenaDancer("player");
    bot = arenaDancer("bot");
    readonly crowd = AUDIENCE_SPOTS;
    hazards: Hazard[] = [];
    throws: Flight[] = [];
    pickups: Pickup[] = [];
    itemEffects: ArenaItemEffect[] = [];
    events: MatchEvent[] = [];
    wallBreak: WallBreak | null = null;
    wallHoles: WallHole[] = [];
    goosePasses: GoosePass[] = [];
    nextPassId = 0;
    elapsed = 0;
    duration = 90;
    remaining = 90;
    started = false;
    ended = false;
    readonly rand: () => number;
    nextGiftAt = 3;
    nextHazardAt = HAZARD_INTERVAL;
    hazardTarget: DancerId = "bot";
    itemBag: Item[] = [];
    nextBotThink = 0;
    nextBotAction = 0;
    botDestination = ARENA_DECKS[1];
    botContesting = false;
    botTowerAim = 0.47;
    constructor(random = Math.random) {
        this.rand = random;
    }

    start(duration = 75) {
        this.player = arenaDancer("player");
        this.bot = arenaDancer("bot");
        this.duration = Number.isFinite(duration) && duration > 0 ? duration : 75;
        this.elapsed = 0;
        this.remaining = this.duration;
        this.started = true;
        this.ended = false;
        this.hazards = [];
        this.throws = [];
        this.pickups = [];
        this.itemEffects = [];
        this.events = [];
        this.wallBreak = null;
        this.wallHoles = [];
        this.goosePasses = [];
        this.nextPassId = 0;
        this.nextGiftAt = 3;
        this.nextHazardAt = HAZARD_INTERVAL;
        this.hazardTarget = this.rand() < 0.5 ? "bot" : "player";
        this.botContesting = false;
        this.botTowerAim = 0.47;
        this.itemBag = [];
        this.nextBotThink = 0.55;
        this.nextBotAction = 1.5;
        this.botDestination = { x: this.bot.x, y: this.bot.y };
    }

    update(dt: number, input: MatchInput = {}, opponent?: MatchInput) {
        if (!this.started || this.ended || !Number.isFinite(dt) || dt <= 0) return;
        let remainingStep = Math.min(dt, this.remaining);
        while (remainingStep > 0.000001) {
            const step = Math.min(remainingStep, 1 / 60);
            remainingStep -= step;
            this.step(step, input, opponent);
        }
        if (this.remaining < 0.00001) {
            this.elapsed = this.duration;
            this.remaining = 0;
            this.ended = true;
            this.itemEffects = [];
            this.throws = this.throws.filter(flight => flight.source === "crowd" || !isArenaEffectItem(flight.kind));
            for (const actor of [this.player, this.bot]) {
                actor.moving = false;
                this.pauseTower(actor);
            }
        }
    }

    useSlot(slot: number, actor = this.player) {
        if (!this.started || this.ended || slot !== 0 && slot !== 1) return false;
        if (actor.tower.state === "building") return this.placeTowerBlock(actor);
        return this.perform(actor, actor === this.player ? this.bot : this.player, slot);
    }

    towerAction(actor: Dancer) {
        if (!this.started || this.ended) return false;
        if (actor.tower.state === "building") return this.placeTowerBlock(actor);
        const rival = actor === this.player ? this.bot : this.player;
        if (towerPunchTarget(actor, rival)) return this.perform(actor, rival, null);
        return this.startTower(actor);
    }

    step(dt: number, input: MatchInput, opponent?: MatchInput) {
        this.elapsed += dt;
        this.remaining = Math.max(0, this.duration - this.elapsed);
        for (const actor of [
            this.player,
            this.bot
        ]){
            actor.stun = Math.max(0, actor.stun - dt);
            actor.air = Math.max(0, actor.air - dt);
            actor.shield = Math.max(0, actor.shield - dt);
            actor.cooldown = Math.max(0, actor.cooldown - dt);
            actor.attack = Math.max(0, actor.attack - dt);
        }
        this.events = this.events.filter((e)=>(e.ttl -= dt) > 0);
        if (this.wallBreak && (this.wallBreak.ttl -= dt) <= 0) this.wallBreak = null;
        const playerDestination = this.moveWithInput(this.player, input, dt);
        const botDestination = opponent ? this.moveWithInput(this.bot, opponent, dt) : this.updateBot(dt);
        if (this.elapsed >= this.nextGiftAt) {
            this.nextGiftAt += GIFT_INTERVAL;
            this.throwGift();
        }
        if (this.elapsed >= this.nextHazardAt) {
            this.nextHazardAt += HAZARD_INTERVAL;
            this.throwHazard();
        }
        this.advanceFlights(dt);
        if (this.itemEffects.length) this.advanceItemEffects(dt, { player: playerDestination, bot: botDestination });
        this.advanceGeese();
        this.advanceHazards(dt);
        this.collectItems(dt);
        for (const actor of [this.player, this.bot]) {
            actor.inZone = arenaInZone(actor);
            updateTower(actor, dt);
        }
    }

    private moveWithInput(actor: Dancer, input: MatchInput, dt: number) {
        const x = input.x ?? Number(!!input.right) - Number(!!input.left);
        const y = input.y ?? Number(!!input.down) - Number(!!input.up);
        if (actor.tower.state === "building") {
            if (input.down ?? (y > 0.01)) this.pauseTower(actor);
            return;
        }
        return this.move(actor, x, y, PLAYER_SPEED, dt);
    }

    move(actor: Dancer, x: number, y: number, speed: number, dt: number) {
        const length = Math.hypot(x, y);
        actor.moving = false;
        if (actor.tower.state === "building" || !arenaFree(actor) || length < 0.01 || !Number.isFinite(length)) return;
        const scale = speed * dt / Math.max(1, length);
        const destination = { x: actor.x + x * scale, y: actor.y + y * scale * VERTICAL_SPEED_RATIO };
        const nx = arenaClamp(destination.x, WALK.left, WALK.right);
        const ny = arenaClamp(destination.y, WALK.top, WALK.bottom);
        actor.moving = Math.abs(nx - actor.x) + Math.abs(ny - actor.y) > 0.005;
        actor.x = nx;
        actor.y = ny;
        if (actor.attack <= 0) actor.facing = Math.abs(x) > Math.abs(y) ? x > 0 ? "right" : "left" : y > 0 ? "down" : "up";
        return destination;
    }

    startTower = startTower;
    placeTowerBlock = placeTowerBlock;
    pauseTower = pauseTower;
    breakTower = breakTower;
    updateBot = updateBot;
    perform = perform;
    blocked = blocked;
    advanceItemEffects = advanceItemEffects;
    collectItems = collectItems;
    nextGift = nextGift;
    throwGift = throwGift;
    throwHazard = throwHazard;
    launchGoose = launchGoose;
    advanceGeese = advanceGeese;
    flight = flight;
    advanceFlights = advanceFlights;
    inBlast = inBlast;
    advanceHazards = advanceHazards;

    feedback(type: string, text: string, actor: Pick<Dancer, "x" | "y" | "id">, color: string, time = 0.76) {
        const event: MatchEvent = {
            type,
            text,
            x: actor.x,
            y: actor.y,
            actorId: actor.id,
            ttl: time,
            total: time,
            color
        };
        this.events.push(event);
        return event;
    }
}

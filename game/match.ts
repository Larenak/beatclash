import { updateBot } from "./bot";
import { advanceFlights, advanceGeese, advanceHazards, flight, inBlast, launchGoose, nextGift, throwGift, throwHazard } from "./crowd";
import { blocked, collectItems, perform } from "./items";
import { interruptMix, mixAction, resolveMix, updateMix } from "./mix";
import { ARENA_DECKS, AUDIENCE_SPOTS, PLAYER_SPEED, VERTICAL_SPEED_RATIO, WALK, arenaClamp, arenaDancer, arenaFree, arenaInZone } from "./world";
import type { Dancer, DancerId, Flight, GoosePass, Hazard, Item, MatchEvent, MatchInput, Pickup, WallBreak, WallHole } from "./types";

const GIFT_INTERVAL = 7;
const HAZARD_INTERVAL = 4;

export class BattleEngine {
    player = arenaDancer("player");
    bot = arenaDancer("bot");
    readonly crowd = AUDIENCE_SPOTS;
    hazards: Hazard[] = [];
    throws: Flight[] = [];
    pickups: Pickup[] = [];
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
    lastGiftSpot = -1;
    itemBag: Item[] = [];
    nextBotThink = 0;
    nextBotAction = 0;
    botDestination = ARENA_DECKS[1];
    botContesting = false;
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
        this.events = [];
        this.wallBreak = null;
        this.wallHoles = [];
        this.goosePasses = [];
        this.nextPassId = 0;
        this.nextGiftAt = 3;
        this.nextHazardAt = HAZARD_INTERVAL;
        this.hazardTarget = this.rand() < 0.5 ? "bot" : "player";
        this.lastGiftSpot = -1;
        this.botContesting = false;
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
            for (const actor of [this.player, this.bot]) {
                actor.moving = false;
                this.interruptMix(actor);
            }
        }
    }

    useSlot(slot: number, actor = this.player) {
        if (!this.started || this.ended || slot !== 0 && slot !== 1) return false;
        return this.perform(actor, actor === this.player ? this.bot : this.player, slot);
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
        const dx = input.x ?? Number(!!input.right) - Number(!!input.left);
        const dy = input.y ?? Number(!!input.down) - Number(!!input.up);
        this.move(this.player, dx, dy, PLAYER_SPEED, dt);
        if (opponent) {
            const x = Number(!!opponent.right) - Number(!!opponent.left);
            const y = Number(!!opponent.down) - Number(!!opponent.up);
            this.move(this.bot, x, y, PLAYER_SPEED, dt);
        } else {
            this.updateBot(dt);
        }
        if (this.elapsed >= this.nextGiftAt) {
            this.nextGiftAt += GIFT_INTERVAL;
            this.throwGift();
        }
        if (this.elapsed >= this.nextHazardAt) {
            this.nextHazardAt += HAZARD_INTERVAL;
            this.throwHazard();
        }
        this.advanceFlights(dt);
        this.advanceGeese();
        this.advanceHazards(dt);
        this.collectItems(dt);
        for (const actor of [this.player, this.bot]) {
            actor.inZone = arenaInZone(actor);
            this.updateMix(actor);
        }
    }

    move(actor: Dancer, x: number, y: number, speed: number, dt: number) {
        const length = Math.hypot(x, y);
        actor.moving = false;
        if (!arenaFree(actor) || length < 0.01 || !Number.isFinite(length)) return;
        const scale = speed * dt / Math.max(1, length);
        const nx = arenaClamp(actor.x + x * scale, WALK.left, WALK.right);
        const ny = arenaClamp(actor.y + y * scale * VERTICAL_SPEED_RATIO, WALK.top, WALK.bottom);
        actor.moving = Math.abs(nx - actor.x) + Math.abs(ny - actor.y) > 0.005;
        if (actor.moving) this.interruptMix(actor);
        actor.x = nx;
        actor.y = ny;
        if (actor.attack <= 0) actor.facing = Math.abs(x) > Math.abs(y) ? x > 0 ? "right" : "left" : y > 0 ? "down" : "up";
    }

    mixAction = mixAction;
    resolveMix = resolveMix;
    interruptMix = interruptMix;
    updateMix = updateMix;
    updateBot = updateBot;
    perform = perform;
    blocked = blocked;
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

    feedback(type: string, text: string, actor: Dancer, color: string, time = 0.76) {
        this.events.push({
            type,
            text,
            x: actor.x,
            y: actor.y,
            actorId: actor.id,
            ttl: time,
            total: time,
            color
        });
    }
}

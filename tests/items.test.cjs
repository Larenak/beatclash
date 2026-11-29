const test = require("node:test");
const assert = require("node:assert/strict");
const { BattleEngine } = require("../dist/lan-engine/game/match.js");
const { PLAYER_SPEED, WALK } = require("../dist/lan-engine/game/world.js");

function start() {
    const match = new BattleEngine(() => 0.5);
    match.start();
    match.nextGiftAt = Infinity;
    match.nextHazardAt = Infinity;
    return match;
}

function cast(match, item, actor = match.player) {
    actor.slots[0] = item;
    assert.equal(match.useSlot(0, actor), true);
    assert.equal(actor.slots[0], null);
    return match.throws.at(-1);
}

test("the gift rotation includes both new items as ordinary pickups", () => {
    const match = start();
    const gifts = Array.from({ length: 5 }, () => match.nextGift());
    assert.deepEqual(new Set(gifts), new Set(["cross", "goose", "hammer", "tornado", "banana"]));
    for (const kind of ["tornado", "banana"]) {
        match.itemBag = [kind];
        match.throwGift();
        const { toX, toY, total } = match.throws.at(-1);
        Object.assign(match.player, { x: toX, y: toY });
        match.update(total, {}, {});
        assert.ok(match.player.slots.includes(kind));
        assert.equal(match.itemEffects.length, 0);
    }
});

test("tornado pull adds to running velocity even at the edge of the arena", () => {
    const dt = 1 / 60;
    const pull = 1.75 / 1.5;
    for (const [x, input, speedRatio] of [
        [300, {}, pull],
        [300, { right: true }, pull + 1],
        [300, { left: true }, pull - 1],
        [WALK.left, { left: true }, pull - 1],
    ]) {
        const match = start();
        const { toX, toY, total } = cast(match, "tornado");
        assert.equal(toX, (WALK.left + WALK.right) / 2);
        assert.equal(toY, (WALK.top + WALK.bottom) / 2);
        Object.assign(match.bot, { x, y: toY });
        const casterX = match.player.x;
        match.update(total, {}, {});
        match.update(dt, {}, input);
        assert.ok(Math.abs(match.bot.x - x - PLAYER_SPEED * speedRatio * dt) < 1e-6);
        assert.equal(match.player.x, casterX);
    }
});

test("a landed tornado lasts three seconds and removes ten points per second in its center", () => {
    const match = start();
    const { toX, toY, total } = cast(match, "tornado", match.bot);
    Object.assign(match.player, { x: toX, y: toY, score: 100 });
    match.update(total, {}, {});
    assert.equal(match.player.score, 100);
    for (const score of [90, 80, 70]) {
        match.update(1, {}, {});
        assert.equal(match.player.score, score);
    }
    assert.equal(match.itemEffects.length, 0);
    match.update(1, {}, {});
    assert.equal(match.player.score, 70);
});

test("a peel lands after 0.4 seconds, waits for the opponent and stuns for two seconds", () => {
    const match = start();
    const target = { x: match.bot.x, y: match.bot.y };
    cast(match, "banana");
    Object.assign(match.bot, { x: target.x + 80, score: 61 });
    match.update(0.399, {}, {});
    assert.equal(match.itemEffects.length, 0);
    match.update(0.001, {}, {});
    const [peel] = match.itemEffects;
    assert.deepEqual({ x: peel.x, y: peel.y }, target);
    match.update(12, {}, {});
    assert.equal(match.itemEffects.length, 1);
    assert.equal(match.player.stun, 0);

    for (let step = 0; step < 60 && match.itemEffects.length; step++) {
        match.update(1 / 60, {}, { left: true });
    }
    assert.equal(match.itemEffects.length, 0);
    assert.equal(match.bot.score, 41);
    assert.equal(match.bot.stun, 2);
    const x = match.bot.x;
    match.update(1.99, {}, { right: true });
    assert.equal(match.bot.x, x);
    match.update(0.03, {}, { right: true });
    assert.ok(match.bot.x > x);
    assert.equal(match.bot.score, 41);
});

test("the thrower also slips on their own peel", () => {
    const match = start();
    const target = { x: match.bot.x, y: match.bot.y };
    cast(match, "banana");
    match.bot.x += 80;
    match.update(0.4, {}, {});
    Object.assign(match.player, { ...target, score: 61 });
    match.update(1 / 60, {}, {});
    assert.equal(match.player.stun, 2);
    assert.equal(match.player.score, 41);
    assert.equal(match.bot.stun, 0);
    assert.equal(match.itemEffects.length, 0);
});

test("the cross shield expires after five seconds", () => {
    const match = start();
    cast(match, "cross");
    assert.equal(match.player.shield, 5);
    match.update(4.99, {}, {});
    assert.ok(match.player.shield > 0);
    match.update(0.02, {}, {});
    assert.equal(match.player.shield, 0);
});

test("a peel hits immediately if the opponent is still there and unused peels clear at match end", () => {
    const match = start();
    match.bot.score = 55;
    cast(match, "banana");
    match.update(0.4, {}, {});
    assert.equal(match.bot.score, 35);
    assert.equal(match.bot.stun, 2);
    assert.equal(match.itemEffects.length, 0);

    match.update(0.3, {}, {});
    cast(match, "banana");
    match.bot.x -= 70;
    match.update(0.4, {}, {});
    assert.equal(match.itemEffects.length, 1);
    match.update(match.remaining, {}, {});
    assert.equal(match.ended, true);
    assert.equal(match.itemEffects.length, 0);
});

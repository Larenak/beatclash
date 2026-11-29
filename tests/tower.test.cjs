const test = require("node:test");
const assert = require("node:assert/strict");
const { BattleEngine } = require("../dist/lan-engine/game/match.js");
const { applyInputStep } = require("../dist/lan-engine/game/replay.js");
const { TOWER_BASE, towerMovingBlock } = require("../dist/lan-engine/game/tower.js");
const { ARENA_DECKS, TOWER_SITES } = require("../dist/lan-engine/game/world.js");

function start(random = () => 0.2) {
    const match = new BattleEngine(random);
    match.start();
    match.nextGiftAt = match.nextHazardAt = Infinity;
    return match;
}

function advance(match, seconds, input = {}, opponent = {}) {
    match.update(seconds, input, opponent);
}

test("the punch trims blocks on both axes and each new block uses the previous footprint", () => {
    const rolls = [0.2, 0.2, 0.2, 0.8, 0.8];
    const match = start(() => rolls.shift() ?? 0.2);
    const { player } = match;
    player.slots = ["goose", "cross"];
    assert.equal(match.towerAction(player), true);
    advance(match, 1.48 / 4);
    assert.equal(match.useSlot(0), true);
    assert.deepEqual(player.tower.blocks[0], { x: 0, y: 0, width: 23, depth: 42 });
    assert.equal(player.score, 5);
    const next = towerMovingBlock(player.tower, player.tower.moving);
    assert.equal(next.width, 23);
    assert.equal(next.depth, 42);
    assert.ok(next.y > 42);
    advance(match, (1.48 - 0.035) / 4);
    assert.equal(match.useSlot(1), true);
    assert.deepEqual(player.tower.blocks[1], { x: 0, y: 28, width: 23, depth: 14 });
    assert.equal(player.score, 15);
    assert.deepEqual(player.slots, ["goose", "cross"]);
});

test("direction down exits without moving in that step and resuming keeps the sweep position", () => {
    const match = start();
    const { player, bot } = match;
    assert.equal(match.towerAction(player), true);
    assert.equal(match.towerAction(bot), true);
    const position = { x: player.x, y: player.y };
    advance(match, 0.74, { x: 1, y: -0.5 }, { left: true });
    assert.deepEqual({ x: player.x, y: player.y }, position);
    match.useSlot(0);
    const sweep = { ...player.tower.moving };
    advance(match, 1 / 60, { x: 0.2, y: 0.7, down: true }, { down: true });
    assert.equal(player.tower.state, "paused");
    assert.equal(bot.tower.state, "paused");
    assert.deepEqual({ x: player.x, y: player.y }, position);
    advance(match, 0.25, { left: true });
    assert.ok(player.x < position.x);
    assert.deepEqual(player.tower.moving, sweep);
    assert.deepEqual(player.tower.blocks, [TOWER_BASE]);
    advance(match, 1 / 60);
    assert.equal(match.towerAction(player), true);
    assert.deepEqual(player.tower.moving, sweep);
    advance(match, 1 / 60);
    assert.notDeepEqual(player.tower.moving, sweep);
});

test("a miss keeps the placed blocks until the owner punches the tower and keeps the score", () => {
    const match = start();
    const { player } = match;
    match.towerAction(player);
    advance(match, 0.74);
    match.useSlot(0);
    match.useSlot(0);
    assert.equal(player.tower.moving, null);
    assert.equal(player.tower.state, "failed");
    assert.equal(player.tower.blocks.length, 1);
    assert.equal(match.towerAction(player), false);
    Object.assign(player, TOWER_SITES.player);
    assert.equal(match.useSlot(0), true);
    assert.equal(player.tower.blocks.length, 0);
    assert.equal(player.tower.lockedUntil, 0);
    assert.equal(player.score, 5);
    Object.assign(player, ARENA_DECKS[0]);
    assert.equal(match.towerAction(player), true);
    advance(match, 0.74);
    assert.equal(match.useSlot(0), true);
    assert.equal(player.score, 10);
});

test("an enemy punch removes the current tower's points and locks rebuilding for five seconds", () => {
    const match = start();
    const { player, bot } = match;
    player.score = 30;
    bot.slots = ["cross", "goose"];
    match.towerAction(player);
    advance(match, 0.74);
    match.useSlot(0);
    advance(match, (1.48 - 0.035) / 2);
    match.useSlot(0);
    assert.equal(player.score, 45);
    Object.assign(bot, TOWER_SITES.player);
    assert.equal(match.towerAction(bot), true);
    assert.equal(player.score, 30);
    assert.equal(player.tower.state, "ready");
    assert.equal(player.tower.blocks.length, 0);
    assert.equal(player.tower.lockedUntil, match.elapsed + 5);
    assert.deepEqual(bot.slots, ["cross", "goose"]);
    assert.equal(match.towerAction(player), false);
    advance(match, 4.99);
    assert.equal(match.towerAction(player), false);
    advance(match, 0.02);
    assert.equal(match.towerAction(player), true);
});

test("the bot reaches its deck and builds with the same tower rules", () => {
    const match = start();
    match.update(4);
    assert.ok(match.bot.tower.blocks.length >= 2);
    assert.ok(match.bot.score >= 15);
});

test("a network placement after leaving the deck does not consume an item", () => {
    const match = start();
    const { player } = match;
    player.slots[0] = "goose";
    const step = (previous, frame, mask, actions) => applyInputStep(match, previous, {
        type: "step", frame, masks: [mask, 0], actions: [actions, []],
    });
    let frame = step(0, 44, 0, ["mix"]);
    frame = step(frame, 45, 0, ["place"]);
    assert.equal(player.score, 5);
    frame = step(frame, 46, 2, []);
    step(frame, 48, 0, ["place"]);
    assert.equal(player.tower.state, "paused");
    assert.equal(player.tower.blocks.length, 1);
    assert.equal(player.slots[0], "goose");
    assert.equal(match.goosePasses.length, 0);
});

test("lockstep places the block seen by both seats despite delayed and repeated taps", () => {
    const match = start();
    const step = (previous, frame, actions = [[], []]) => applyInputStep(match, previous, {
        type: "step", frame, masks: [0, 0], actions,
    });
    let frame = step(0, 44, [["mix"], ["mix"]]);
    const place = { type: "place", viewedAt: match.elapsed };
    frame = step(frame, 69);
    step(frame, 70, [[place, place], [place, place]]);
    for (const actor of [match.player, match.bot]) {
        assert.deepEqual(actor.tower.blocks, [{ x: 0, y: 0, width: 67, depth: 42 }]);
        assert.equal(actor.score, 5);
        assert.equal(actor.tower.state, "building");
    }
});

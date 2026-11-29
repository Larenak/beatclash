const { test } = require("node:test");
const assert = require("node:assert/strict");
const { RoomServer } = require("../dist/lan-engine/network/room-server.js");

test("two seats receive identical ordered inputs, finish, return to lobby and replay", () => {
    let now = 0;
    const room = new RoomServer("123456", "a", () => now);
    room.join("b");
    const messages = [[], []];
    const a = room.attach("a", message => messages[0].push(message));
    const b = room.attach("b", message => messages[1].push(message));
    const info = room.chooseTrack("a", "Test", 2, "ignition");
    room.command("a","ready",info.revision);
    assert.equal(room.command("b","ready",info.revision).lockstep, true);
    now = 2500;
    room.tick();
    b.input(8, "mix");
    const place = { type: "place", viewedAt: 0.7 };
    b.input(8, place);
    a.input(4, 0);
    for (let i = 1; i <= 60; i++) { now = 2500 + i * 1000 / 30; room.tick(); }
    assert.deepEqual(messages[0], messages[1]);
    assert.equal(messages[0][0].type, "start");
    assert.deepEqual(messages[0][1].actions, [[0], ["mix", place]]);
    assert.equal(messages[0].at(-1).frame, 120);
    assert.equal(room.command("a","poll",0).round, null);
    assert.equal(room.command("a","lobby",0).finished, true);
    assert.equal(room.command("b","lobby",0).startsIn, null);
    room.command("a","ready",info.revision);
    room.command("b","ready",info.revision);
    b.close();
    assert.equal(room.command("a","poll",0).startsIn, null);
    assert.throws(() => room.attach("invalid", () => {}));
});

test("a host can return from Android DocumentsUI without losing the room", () => {
    let now = 0;
    const room = new RoomServer("123456", "host", () => now);
    room.join("guest");
    now = 65000;
    room.tick();
    assert.equal(room.expired(), false);
    assert.equal(room.command("host", "poll", 0).guest, true);
    now += 181000;
    assert.equal(room.expired(), true);
});

test("clients with no socket can still play and a guest cannot replace the track", () => {
    let now = 0;
    const room = new RoomServer("123456", "a", () => now);
    room.join("b");
    assert.throws(() => room.chooseTrack("b", "bad", 20));
    const track = room.chooseTrack("a", "First", 3);
    room.command("a", "ready", track.revision);
    assert.equal(room.command("b", "ready", track.revision).lockstep, false);
    now = 2550;
    room.tick();
    assert.ok(room.command("a", "poll", 0).round.elapsed > 0);
});

test("HTTP rooms place a guest's block at the time shown in their snapshot", () => {
    let now = 0;
    const room = new RoomServer("123456", "host", () => now);
    room.join("guest");
    const track = room.chooseTrack("host", "Test", 10);
    room.command("host", "ready", track.revision);
    assert.equal(room.command("guest", "ready", track.revision).timedPlacement, true);
    now = 2500;
    room.tick();
    const act = (action, sequence) => room.command("guest", "poll", 0, {
        actions: [{ sequence, action }],
    }).round;
    assert.equal(act("mix", 1).bot.tower.state, "building");
    const advance = (milliseconds) => {
        for (let step = 0; step < milliseconds; step += 20) {
            now += 20;
            room.tick();
        }
    };
    advance(740);
    const viewedAt = room.command("guest", "poll", 0).round.elapsed;
    advance(400);
    const { bot } = act({ type: "place", viewedAt }, 2);
    assert.deepEqual(bot.tower.blocks, [{ x: 0, y: 0, width: 68, depth: 42 }]);
    assert.equal(bot.score, 5);
});

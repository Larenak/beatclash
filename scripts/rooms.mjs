import { randomBytes, randomInt } from "node:crypto";
import { performance } from "node:perf_hooks";
import { parseBuffer } from "music-metadata";
import { RoomError, RoomServer } from "../dist/lan-engine/network/room-server.js";

const MAX_MP3 = 30 * 1024 * 1024;
const rooms = new Map();
const newToken = () => randomBytes(24).toString("hex");

export function runRooms() {
    return setInterval(() => {
        for (const [code, { state }] of rooms) {
            if (state.expired()) rooms.delete(code);
            else state.tick();
        }
    }, 1000 / 60);
}

async function readBody(req, limit) {
    if (Number(req.headers["content-length"]) > limit) throw new RoomError(413, "Файл слишком большой.");
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
        size += chunk.length;
        if (size > limit) throw new RoomError(413, "Файл слишком большой.");
        chunks.push(chunk);
    }
    return Buffer.concat(chunks);
}

async function upload(req, room, token) {
    room.state.authorizeTrack(token);
    if (room.uploading) throw new RoomError(409, "Трек уже загружается.");
    room.uploading = true;
    try {
        const body = await readBody(req, MAX_MP3 + 8192);
        const type = req.headers["content-type"] ?? "";
        const track = (await new Response(body, { headers: { "content-type": type } }).formData()).get("track");
        if (!track || typeof track === "string" || !/\.mp3$/i.test(track.name) || !track.size || track.size > MAX_MP3) {
            throw new RoomError(400, "Выбери MP3 размером до 30 МБ.");
        }
        const bytes = Buffer.from(await track.arrayBuffer());
        const { format } = await parseBuffer(bytes, "audio/mpeg", { duration: true });
        if (!format.container?.startsWith("MPEG") || !format.duration) throw new RoomError(400, "Не удалось прочитать MP3.");
        if (rooms.get(room.state.code) !== room) throw new RoomError(404, "Комната уже закрыта.");
        const info = room.state.chooseTrack(token, track.name, format.duration);
        room.audio = bytes;
        return info;
    } finally {
        room.uploading = false;
    }
}

async function dispatch(req, path) {
    if (path === "/health" && req.method === "GET") return { lan: true };
    if (req.method !== "POST") throw new RoomError(405, "Способ запроса не поддерживается.");
    if (path === "/create") {
        if (rooms.size >= 12) throw new RoomError(503, "Слишком много комнат.");
        let code;
        do { code = String(randomInt(100000, 1000000)); } while (rooms.has(code));
        const state = new RoomServer(code, newToken(), () => performance.now());
        rooms.set(code, { state });
        return state.member();
    }

    const [code, action] = path.slice(1).split("/");
    const room = rooms.get(code);
    if (!room) throw new RoomError(404, "Комната не найдена или уже закрыта.");
    const { state } = room;
    if (action === "join") return state.join(newToken());
    const token = req.headers["x-beatclash-token"];
    const revision = Number(req.headers["x-beatclash-revision"]);
    if (action === "leave") {
        if (state.leave(token)) rooms.delete(code);
        return {};
    }
    if (action === "track") return upload(req, room, token);
    if (action === "audio") {
        state.authorizeAudio(token, revision);
        return room.audio;
    }
    if (action === "ready" && room.uploading) throw new RoomError(409, "Дождись загрузки трека.");

    let input;
    if (action === "poll") {
        const body = await readBody(req, 4096);
        if (body.length) {
            try { input = JSON.parse(body.toString()); }
            catch { throw new RoomError(400, "Неверный ввод."); }
            if (!input || typeof input !== "object") throw new RoomError(400, "Неверный ввод.");
        }
        if (rooms.get(code) !== room) throw new RoomError(404, "Комната уже закрыта.");
    }
    return state.command(token, action, revision, input);
}

export async function roomRequest(req, res, path) {
    res.setHeader("cache-control", "no-store");
    try {
        const result = await dispatch(req, path);
        if (Buffer.isBuffer(result)) {
            res.writeHead(200, { "content-type": "audio/mpeg", "content-length": result.length });
            return res.end(result);
        }
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(result));
    } catch (error) {
        const status = error instanceof RoomError ? error.status : 400;
        res.writeHead(status, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: error instanceof RoomError ? error.message : "Не удалось обработать запрос." }));
    }
}

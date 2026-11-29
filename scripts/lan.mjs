import { spawn, spawnSync } from "node:child_process";
import { createServer, request } from "node:http";
import { isIPv4 } from "node:net";
import { createRequire } from "node:module";
import { networkInterfaces } from "node:os";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { onlineServer } from "./online.mjs";

const require = createRequire(import.meta.url);
const cliRoot = dirname(require.resolve("lecodes-cli/package.json"));
const cli = join(cliRoot, "dist", "index.js");
const project = fileURLToPath(new URL("../", import.meta.url));
const virtualInterface = /clash|vpn|wsl|docker|hyper-v|vethernet|virtualbox|vmware|\btap\b|\btun\b|zerotier|tailscale|wireguard|hamachi/i;
const localIPv4 = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;

function lanAddresses() {
    const preferred = process.env.BEATCLASH_HOST;
    if (preferred) {
        if (!isIPv4(preferred)) throw new Error("BEATCLASH_HOST must be an IPv4 address.");
        return [{ name: "", address: preferred }];
    }
    return Object.entries(networkInterfaces()).flatMap(([name, entries]) =>
        (entries ?? []).filter(({ family, internal, address }) => family === "IPv4" && !internal &&
            !virtualInterface.test(name) && !/^(169\.254|198\.(18|19))\./.test(address))
            .map(({ address }) => ({ name, address })))
        .sort((a, b) => Number(localIPv4.test(b.address)) - Number(localIPv4.test(a.address)));
}
const addresses = lanAddresses();

const build = spawnSync(process.execPath, [require.resolve("typescript/bin/tsc"), "network/room-server.ts",
    "--target", "ES2020", "--module", "commonjs", "--strict", "--skipLibCheck", "--outDir", "dist/lan-engine"], {
    cwd: project, stdio: "inherit",
});
if (build.status !== 0) process.exit(build.status ?? 1);
const { roomRequest, runRooms } = await import("./rooms.mjs");
const port = Number(process.env.BEATCLASH_PORT ?? 4501);
const onlinePort = Number(process.env.BEATCLASH_ONLINE_PORT ?? 4503);
const publicMode = process.argv.includes("--online");
const onlineBundle = join(project, "dist", "online-app.js");
if (publicMode) {
    const result = spawnSync(process.execPath, [cli, "compile", "--entry", "main.ts", "--public-url", "/public",
        "--no-sourcemap", "-o", onlineBundle], { cwd: project, stdio: "inherit" });
    if (result.status !== 0) process.exit(result.status ?? 1);
}
const online = publicMode ? onlineServer({ project, runtime: join(cliRoot, "runtime", "web"),
    bundle: onlineBundle, roomRequest }) : null;
const devPort = Number(process.env.BEATCLASH_DEV_PORT ?? 4502);
const target = { hostname: "127.0.0.1", port: devPort };
const dev = spawn(process.execPath, [cli, "dev", "--host", "127.0.0.1", "--port", String(devPort), "--no-qr"], {
    cwd: project, stdio: ["ignore", "pipe", "inherit"], env: { ...process.env, NO_COLOR: "1" },
});
let playerPath;
const prefix = "/beatclash-lan";
const server = createServer((req, res) => {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path.startsWith(prefix + "/")) {
        return void roomRequest(req, res, path.slice(prefix.length));
    }
    if (path === "/") {
        if (playerPath) {
            res.writeHead(302, { location: playerPath, "cache-control": "no-store" });
            return res.end();
        }
        res.writeHead(503, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
        return res.end('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="2"><title>BeatClash</title><p>BeatClash загружается…</p>');
    }
    const upstream = request({ ...target, method: req.method, path: req.url, headers: req.headers }, (reply) => {
        res.writeHead(reply.statusCode, reply.headers);
        reply.pipe(res);
    });
    upstream.on("error", () => { if (!res.headersSent) res.writeHead(502); res.end(); });
    req.pipe(upstream);
});

server.on("upgrade", (req, socket, head) => {
    const upstream = request({ ...target, path: req.url, headers: req.headers });
    upstream.on("upgrade", (reply, peer, pending) => {
        const headers = reply.rawHeaders;
        let response = "HTTP/1.1 101 Switching Protocols\r\n";
        for (let i = 0; i < headers.length; i += 2) response += headers[i] + ": " + headers[i + 1] + "\r\n";
        socket.write(response + "\r\n");
        if (pending.length) socket.write(pending);
        if (head.length) peer.write(head);
        socket.pipe(peer).pipe(socket);
        peer.on("error", () => socket.destroy());
        socket.on("error", () => peer.destroy());
        socket.on("close", () => peer.destroy());
        peer.on("close", () => socket.destroy());
    });
    upstream.on("response", () => socket.destroy());
    upstream.on("error", () => socket.destroy());
    upstream.end();
});

const timer = runRooms();
function close() {
    clearInterval(timer);
    server.close();
    online?.close();
    dev.kill();
}
dev.on("exit", (code) => { close(); process.exitCode = code ?? 0; });
dev.on("error", (error) => { console.error(error.message); close(); process.exitCode = 1; });
server.on("error", (error) => { console.error(error.message); close(); process.exitCode = 1; });
process.on("SIGINT", close);
process.on("SIGTERM", close);
server.listen(port, "0.0.0.0");
online?.on("error", (error) => { console.error(error.message); close(); process.exitCode = 1; });
online?.listen(onlinePort, "127.0.0.1", () => {
    console.log("Online gateway: http://127.0.0.1:" + onlinePort);
    console.log("Tunnel: ssh -n -T -o ServerAliveInterval=25 -R 80:127.0.0.1:" + onlinePort + " proxy.tunnl.gg output=json");
});
createInterface({ input: dev.stdout }).on("line", (line) => {
    const match = line.match(/In the browser:\s+http:\/\/localhost:\d+(\/t\/[a-f0-9]+\/web\/)/i);
    if (!match) return;
    playerPath = match[1] + "player/?dev=..%2F..&beatclash=lan";
    console.log("BeatClash: http://localhost:" + port);
    for (const { name, address } of addresses) {
        console.log("LAN: http://" + address + ":" + port + (name ? " (" + name + ")" : ""));
    }
    if (!addresses.length) console.log("LAN: connect this computer to Wi-Fi or Ethernet, or set BEATCLASH_HOST.");
});

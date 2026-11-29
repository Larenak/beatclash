import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const windows = process.platform === "win32";
const dev = spawn("lecodes", ["dev", "--host", "127.0.0.1", "--port", "4500", "--no-qr"], {
    cwd: project,
    shell: windows,
    stdio: ["inherit", "pipe", "pipe"],
    env: { ...process.env, NO_COLOR: "1" },
});

function openInDefaultBrowser(address) {
    const command = windows ? "cmd.exe" : process.platform === "darwin" ? "open" : "xdg-open";
    const args = windows ? ["/d", "/c", "start", "", address] : [address];
    const browser = spawn(command, args, { detached: true, stdio: "ignore" });
    browser.on("error", () => {
        console.error("Браузер не открылся. Скопируй прямой адрес из терминала.");
    });
    browser.on("exit", (code) => {
        if (code) console.error("Браузер не открылся. Скопируй прямой адрес из терминала.");
    });
    browser.unref();
}

let opened = false;
for (const [input, output] of [[dev.stdout, process.stdout], [dev.stderr, process.stderr]]) {
    createInterface({ input }).on("line", (line) => {
        output.write(line + "\n");
        const match = line.match(/In the browser:\s+(http:\/\/localhost:\d+\/t\/[a-f0-9]+\/web\/)/i);
        if (!match || opened) return;
        opened = true;
        const player = new URL("player/", match[1]).href;
        console.log("\nBeatClash для клавиатуры: " + player + "\n");
        openInDefaultBrowser(player);
    });
}

dev.on("error", (error) => {
    console.error("Не удалось запустить lecodes: " + error.message);
    process.exitCode = 1;
});
dev.on("exit", (code, signal) => {
    process.exitCode = code ?? (signal === "SIGINT" ? 130 : 1);
});
for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => dev.kill(signal));
}

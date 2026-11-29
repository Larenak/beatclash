import type { BattleEngine } from "../game/match";
import { TORNADO_DURATION, TORNADO_RADIUS } from "../game/items";
import type { ArenaItemEffect, Dancer, Point } from "../game/types";
import { ARENA_SIZE, arenaClamp } from "../game/world";
import { worldY } from "./layout";
import type { CameraOffset } from "./music-shake";

const { width: WIDTH, height: HEIGHT } = ARENA_SIZE;
const CAMERA_SHAKE_GAIN = 2 / 3;
const FACING_ANGLE = { right: 0, up: 90, left: 180, down: -90 };
const TURN = Math.PI * 2;
const WIND_COLOR = "#8ce5ff";

interface Burst {
    duration: number;
    size: number;
    sparks: number;
    lift?: number;
    shake?: number;
    flash?: number;
    color?: string;
}

const BURSTS: Record<string, Burst> = {
    giftLand:     { duration: 0.40, size: 118, sparks: 8 },
    pickup:       { duration: 0.50, size: 134, sparks: 10, lift: 24 },
    stun:         { duration: 0.44, size: 150, sparks: 12, lift: 33, shake: 10 },
    air:          { duration: 0.65, size: 260, sparks: 18, lift: 32, shake: 17, flash: 0.17, color: "#e293ff" },
    shield:       { duration: 0.52, size: 150, sparks: 10, lift: 38 },
    block:        { duration: 0.44, size: 144, sparks: 12, lift: 40, shake: 6 },
    goose:        { duration: 0.46, size: 136, sparks: 10, lift: 37 },
    gooseBreach:  { duration: 0.65, size: 236, sparks: 18, shake: 14, flash: 0.14, color: "#ffac62" },
    gooseImpact:  { duration: 0.76, size: 370, sparks: 24, shake: 20, flash: 0.20, color: "#d9ff72" },
    tomatoImpact: { duration: 0.46, size: 136, sparks: 12, shake: 5 },
    bottleImpact: { duration: 0.46, size: 136, sparks: 14, shake: 5 },
};
const TORNADO_IMPACT: Burst = { duration: 0.37, size: 166, sparks: 14 };

function outlineTexture(sweep: boolean) {
    const canvas = new Canvas(128, 128, { pixelRatio: 2 });
    canvas.lineCap = "round";
    canvas.beginPath().arc(64, 64, 47, sweep ? -1.06 : 0, sweep ? 1.06 : 2 * Math.PI);
    canvas.strokeStyle = "#221229dd";
    canvas.lineWidth = sweep ? 17 : 13;
    canvas.stroke();
    canvas.strokeStyle = "#ffffff55";
    canvas.lineWidth = sweep ? 13 : 9;
    canvas.stroke();
    canvas.strokeStyle = "#ffffff";
    canvas.lineWidth = sweep ? 7 : 5;
    canvas.stroke();
    return canvas.texture();
}

function glowTexture() {
    const canvas = new Canvas(128, 128);
    const gradient = canvas.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.36, "#ffffffb0");
    gradient.addColorStop(1, "#ffffff00");
    canvas.fillStyle = gradient;
    canvas.fillRect(0, 0, 128, 128);
    return canvas.texture();
}

function beamTexture() {
    const canvas = new Canvas(128, 128);
    const gradient = canvas.createLinearGradient(0, 0, 0, 128);
    gradient.addColorStop(0, "#ffffffbd");
    gradient.addColorStop(0.55, "#ffffff52");
    gradient.addColorStop(1, "#ffffff00");
    canvas.fillStyle = gradient;
    canvas.beginPath().moveTo(58, 0).lineTo(70, 0).lineTo(127, 128).lineTo(1, 128).closePath().fill();
    return canvas.texture();
}

function sparkTexture() {
    const canvas = new Canvas(32, 16);
    canvas.beginPath().moveTo(1, 8).lineTo(17, 1).lineTo(31, 8).lineTo(17, 15).closePath();
    canvas.strokeStyle = "#2e1539";
    canvas.lineWidth = 2;
    canvas.fillStyle = "#ffffff";
    canvas.fill().stroke();
    return canvas.texture();
}

function windTexture() {
    const canvas = new Canvas(64, 16);
    const gradient = canvas.createLinearGradient(0, 0, 64, 0);
    gradient.addColorStop(0, "#ffffff00");
    gradient.addColorStop(0.65, "#ffffffb8");
    gradient.addColorStop(0.86, "#ffffff");
    gradient.addColorStop(1, "#ffffff00");
    canvas.fillStyle = gradient;
    canvas.strokeStyle = "#272044b0";
    canvas.lineWidth = 1.6;
    canvas.beginPath().moveTo(0, 12).lineTo(33, 6).lineTo(53, 2).lineTo(63, 4)
        .lineTo(54, 9).lineTo(38, 11).closePath().stroke().fill();
    return canvas.texture();
}

export class ArenaEffects {
    private readonly texture = {
        ring: outlineTexture(false), slash: outlineTexture(true), glow: glowTexture(),
        spark: sparkTexture(), wind: windTexture(),
    };
    private readonly layer = { ring: 5, slash: 6, glow: 5, spark: 6, wind: 6 };
    private readonly pool: Record<keyof ArenaEffects["texture"], Sprite[]> = { ring: [], slash: [], glow: [], spark: [], wind: [] };
    private readonly used = { ring: 0, slash: 0, glow: 0, spark: 0, wind: 0 };
    private readonly filter = Material2D.sprite({ filter: "linear" });
    private readonly lamps: Sprite[];
    private readonly flash: Sprite;
    private zoom = 1;
    private cameraY = HEIGHT / 2;
    private shakeScale = 1;
    private shaking = false;

    constructor(private readonly scene: Scene2D) {
        const beam = beamTexture();
        this.lamps = [428, 550].map((x, index) => {
            const light = new Sprite({
                texture: beam, anchor: [0.5, 0], position: [x, worldY(51)], size: [280, 440],
                color: index === 0 ? "#69a6ff" : "#f16bff", renderPriority: 1,
                material: Material2D.additive({ filter: "linear" }),
            });
            scene.add(light);
            return light;
        });
        this.flash = new Sprite({
            position: [WIDTH / 2, HEIGHT / 2], size: [WIDTH, HEIGHT], renderPriority: 5, opacity: 0,
        });
        this.flash.z = -1;
        scene.add(this.flash);
    }

    fit(zoom: number, header: number, shortSide: number) {
        this.zoom = zoom;
        this.cameraY = HEIGHT / 2 + header / (2 * zoom);
        this.shakeScale = Math.max(0.7, Math.min(1, shortSide / 520));
        this.resetCamera();
    }

    resetCamera() {
        this.shaking = false;
        this.scene.camera.zoom = this.zoom;
        this.scene.camera.position = [WIDTH / 2, this.cameraY];
    }

    draw(match: BattleEngine, music?: CameraOffset, cameraActive = true) {
        const keys = Object.keys(this.used) as (keyof ArenaEffects["texture"])[];
        for (const kind of keys) this.used[kind] = 0;
        this.lamps.forEach((lamp, index) => {
            const phase = match.elapsed * (1.48 + index * 0.28) + index * 2.3;
            lamp.rotation = Math.sin(phase) * 32;
            lamp.opacity = 0.50 + 0.24 * Math.sin(phase * 0.85);
        });

        let kick = 0;
        let kickAge = 0;
        let side = 1;
        let tint = "#fff";
        let flash = 0;
        for (const vortex of match.itemEffects) {
            if (vortex.kind !== "tornado") continue;
            const age = Math.max(0, match.elapsed - vortex.landedAt);
            const rival = vortex.owner === "player" ? match.bot : match.player;
            this.drawTornado(vortex, rival, age);
            const impact = age / TORNADO_IMPACT.duration;
            if (impact >= 1) continue;
            this.drawBurst(vortex, TORNADO_IMPACT, impact, WIND_COLOR);
            const amplitude = 6 * (1 - impact) ** 2;
            if (amplitude > kick) {
                kick = amplitude;
                kickAge = age;
                side = vortex.x < WIDTH / 2 ? 1 : -1;
            }
        }
        for (const event of match.events) {
            const burst = BURSTS[event.type];
            if (!burst) continue;
            const age = event.total - event.ttl;
            const t = age / burst.duration;
            if (t >= 1) continue;
            const color = burst.color ?? event.color;
            const round = event.type === "gooseBreach" || event.type === "block" || event.type === "shield";
            this.drawBurst(event, burst, t, color, round ? 0.86 : 0.55);
            const amplitude = (burst.shake ?? 0) * Math.max(0, 1 - age / 0.42) ** 1.3;
            if (amplitude > kick) {
                kick = amplitude;
                kickAge = age;
                side = event.x < WIDTH / 2 ? 1 : -1;
            }
            const flare = (burst.flash ?? 0) * Math.max(0, 1 - age / 0.20) ** 1.5;
            if (flare > flash) {
                flash = flare;
                tint = color;
            }
        }
        this.drawSwings(match);
        for (const kind of keys) {
            for (let i = this.used[kind]; i < this.pool[kind].length; i++) this.pool[kind][i].visible = false;
        }
        this.flash.visible = flash > 0;
        if (flash > 0) {
            this.flash.color = tint;
            this.flash.opacity = flash;
        }
        if (cameraActive) this.moveCamera(kick, kickAge, side, music);
    }

    private drawBurst({ x, y }: Point, burst: Burst, t: number, color: string, ratio = 0.55) {
        const origin = worldY(y - (burst.lift ?? 0));
        const expansion = 1 - (1 - t) ** 2;
        const radius = burst.size * (0.34 + expansion * 0.90);
        const fade = 1 - t;
        this.paint("ring", x, origin, radius, radius * ratio, color, fade ** 0.8);
        this.paint("glow", x, origin, radius * 0.96, radius * (ratio + 0.20), color, 0.78 * fade ** 2);
        if (burst.size >= 200 && t >= 0.12) {
            this.paint("ring", x, origin, radius * 0.74, radius * ratio * 0.74, "#fff2d6", 0.83 * fade);
        }
        for (let i = 0; i < burst.sparks; i++) {
            const angle = Math.PI * 2 * i / burst.sparks + 0.5;
            const reach = burst.size * (0.11 + expansion * (0.27 + (i % 4) * 0.065));
            const sx = x + Math.cos(angle) * reach;
            const sy = origin + Math.sin(angle) * reach * ratio + t * 11;
            const core = (i % 3 === 0 ? 10 : 6) * (1 - t * 0.58);
            this.paint("spark", sx, sy, core * 2.5, core, i % 3 === 0 ? "#fff4e4" : color, fade, angle * 180 / Math.PI);
        }
    }

    private drawTornado({ x, y }: ArenaItemEffect, rival: Dancer, age: number) {
        const fade = arenaClamp((TORNADO_DURATION - age) / 0.30, 0, 1);
        const strength = (0.45 + 0.55 * Math.min(1, age / 0.18)) * fade;
        const floor = worldY(y);
        this.paint("glow", x, floor + 22, 144, 89, WIND_COLOR, 0.42 * strength);

        // Stagger the turns so the lower part of the funnel spins faster.
        for (let level = 0; level < 4; level++) {
            const radius = 21 + level * 10;
            const height = 18 + level * 21;
            const phase = age * (18 - level * 1.65) + level * 0.95;
            for (let spoke = 0; spoke < 4; spoke++) {
                const angle = phase + spoke * TURN / 4;
                const cos = Math.cos(angle), sin = Math.sin(angle);
                const front = (1 - sin) / 2;
                const tangent = Math.atan2(cos * 0.30, -sin) * 180 / Math.PI;
                this.paint("wind", x + cos * radius, floor + height + sin * radius * 0.30,
                    22 + level * 7 + front * 14, 6 + front * 4, front > 0.65 ? "#e0f9ff" : "#a09eff",
                    strength * (0.26 + 0.68 * front), tangent);
            }
        }

        for (let i = 0; i < 10; i++) {
            const progress = (age * 1.65 + i / 10) % 1;
            const angle = i * 2.4 + progress * 4.2 + age * 4;
            const radius = 12 + (1 - progress) * 58;
            const color = i % 3 === 0 ? "#dadbff" : WIND_COLOR;
            this.paint("spark", x + Math.cos(angle) * radius, floor + Math.sin(angle) * radius * 0.47 + progress * 19,
                7 + i % 3 * 2, 3 + i % 2 * 2, color, strength * Math.sin(progress * Math.PI) * 0.85,
                angle * 180 / Math.PI);
        }

        const dx = x - rival.x;
        const dy = rival.y - y;
        const distance = Math.hypot(dx, dy);
        if (rival.shield > 0 || distance < TORNADO_RADIUS) return;
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        const lanes = 7;
        for (let i = 0; i < lanes; i++) {
            const progress = (age * 2.4 + i / lanes) % 1;
            const offset = Math.sin(progress * TURN + i * 2.4) * 19 * (1 - progress);
            this.paint("wind", rival.x + dx * progress - dy / distance * offset,
                worldY(rival.y) + dy * progress + 30 + dx / distance * offset,
                25 + progress * 16, 8, WIND_COLOR, strength * Math.sin(progress * Math.PI) * 0.85, angle);
        }
    }

    private drawSwings({ player, bot }: BattleEngine) {
        for (const dancer of [player, bot]) {
            const hammer = dancer.attackType === "hammer";
            if (dancer.attack <= 0 || (!hammer && dancer.attackType !== "punch")) continue;
            const duration = hammer ? 0.45 : 0.24;
            const t = 1 - dancer.attack / duration;
            if (t >= 0.85) continue;
            const angle = FACING_ANGLE[dancer.facing] + (t - 0.38) * (hammer ? 85 : 43);
            const size = (hammer ? 180 : 133) * (0.72 + t * 0.40);
            this.paint("slash", dancer.x, worldY(dancer.y - 39), size, size,
                hammer ? "#ef95ff" : "#ffe49c", (1 - t / 0.85) ** 0.7, angle);
        }
    }

    private moveCamera(kick: number, age: number, side: number, music?: CameraOffset) {
        if (kick <= 0 && !music) {
            if (this.shaking) this.resetCamera();
            return;
        }
        this.shaking = true;
        const force = kick * this.shakeScale;
        const zoom = this.zoom * (1 + force * 0.0018);
        // Hold the first recoil across several frames before the camera rebounds.
        const rebound = Math.max(0, age - 0.045);
        const x = side * force * Math.cos(rebound * 57);
        const y = force * 0.38 * Math.cos(rebound * 73 + 0.72);
        this.scene.camera.zoom = this.zoom + (zoom - this.zoom) * CAMERA_SHAKE_GAIN;
        // Musical recoil is expressed in arena units, like the reference canvas.
        this.scene.camera.position = [
            WIDTH / 2 + (x / zoom - (music?.x ?? 0)) * CAMERA_SHAKE_GAIN,
            this.cameraY + (y / zoom + (music?.y ?? 0)) * CAMERA_SHAKE_GAIN,
        ];
    }

    private paint(kind: keyof ArenaEffects["texture"], x: number, y: number, w: number, h: number,
        color: string, opacity: number, rotation = 0) {
        const index = this.used[kind]++;
        let sprite = this.pool[kind][index];
        if (!sprite) {
            sprite = new Sprite({ texture: this.texture[kind], anchor: [0.5, 0.5], renderPriority: this.layer[kind], material: this.filter });
            this.pool[kind][index] = sprite;
            this.scene.add(sprite);
        }
        sprite.visible = true;
        sprite.position = [x, y];
        sprite.size = [w, h];
        sprite.color = color;
        sprite.opacity = opacity;
        sprite.rotation = rotation;
    }
}

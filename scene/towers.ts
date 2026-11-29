import type { BattleEngine } from "../game/match";
import { TOWER_BASE, towerMovingBlock } from "../game/tower";
import type { Dancer, DancerId, Point, TowerBlock } from "../game/types";
import { ARENA_SIZE, TOWER_SITES } from "../game/world";
import { worldY } from "./layout";

const BASE_HEIGHT = 7;
const DEPTH_SCALE = 0.63;
const PALETTE = {
    player: { top: "#62c6b1", alternate: "#71d5be", front: "#2f716a", moving: "#a4f1cb" },
    bot: { top: "#d879a4", alternate: "#e490b2", front: "#874468", moving: "#fac2d6" },
};

interface BlockView {
    outline: Sprite;
    top: Sprite;
    front: Sprite;
}

function blockHeight(levels: number) {
    return Math.min(14, 211 / (levels + 1));
}

export class ArenaTowers {
    private readonly blocks: BlockView[] = [];
    private used = 0;
    private readonly texture: Texture2D;
    private readonly guides: [Sprite, Sprite];

    constructor(private readonly scene: Scene2D) {
        const canvas = new Canvas(2, 2);
        canvas.fillStyle = "#ffffff";
        canvas.fillRect(0, 0, 2, 2);
        this.texture = canvas.texture();
        this.guides = [this.sprite(), this.sprite()];
    }

    draw(match: BattleEngine) {
        this.used = 0;
        this.drawTower(match.player, match.elapsed, this.guides[0]);
        this.drawTower(match.bot, match.elapsed, this.guides[1]);
        for (const event of match.events) {
            const id = event.actorId;
            if (!event.towerBlocks || !id) continue;
            const age = (event.total - event.ttl) / 0.55;
            if (age >= 1) continue;
            const height = blockHeight(event.towerBlocks.length);
            const colors = PALETTE[id];
            event.towerBlocks.forEach((block, level) => {
                const direction = level % 2 ? -1 : 1;
                const piece = { ...block, x: block.x + direction * (12 + level % 4 * 10) * age, y: block.y + age * 16 };
                const lift = Math.max(0, BASE_HEIGHT + level * height - age ** 2 * 240);
                this.drawBlock(id, piece, lift, height, colors.top, colors.front, level + 1, 1 - age);
            });
        }
        for (let index = this.used; index < this.blocks.length; index++) {
            const view = this.blocks[index];
            view.outline.visible = view.top.visible = view.front.visible = false;
        }
    }

    private drawTower(actor: Dancer, elapsed: number, guide: Sprite) {
        const { tower, id } = actor;
        const colors = PALETTE[id];
        const height = blockHeight(tower.blocks.length);
        const baseColor = elapsed < tower.lockedUntil ? "#654252" : "#4b465b";
        this.drawBlock(id, TOWER_BASE, 0, BASE_HEIGHT, baseColor, "#33293b", 0);
        tower.blocks.forEach((block, level) => {
            const top = level % 2 ? colors.alternate : colors.top;
            this.drawBlock(id, block, BASE_HEIGHT + level * height, height, top, colors.front, level + 1);
        });
        guide.visible = tower.state === "building" && !!tower.moving;
        if (!guide.visible || !tower.moving) return;
        const block = towerMovingBlock(tower, tower.moving);
        const lift = BASE_HEIGHT + height * tower.blocks.length;
        const pos = this.position(TOWER_SITES[id], block, lift);
        const level = tower.blocks.length + 1;
        const z = this.depth(id, level);
        this.rect(guide, pos.x, pos.y, block.width, block.depth * DEPTH_SCALE, colors.moving, z - 0.00001, 0.28);
        this.drawBlock(id, block, lift + 7, height, colors.moving, colors.front, level);
    }

    private drawBlock(id: DancerId, block: TowerBlock, lift: number, height: number, top: string, front: string, level: number, opacity = 1) {
        const index = this.used++;
        const view = this.blocks[index] ?? (this.blocks[index] = {
            outline: this.sprite(), top: this.sprite(), front: this.sprite(),
        });
        const pos = this.position(TOWER_SITES[id], block, lift + height);
        const depth = block.depth * DEPTH_SCALE;
        const z = this.depth(id, level);
        const edge = Math.min(1.5, block.width / 4, depth / 4, height / 3);
        this.rect(view.outline, pos.x, pos.y, block.width, depth + height, "#24192c", z, opacity);
        this.rect(view.top, pos.x + edge, pos.y + edge, block.width - edge * 2, depth - edge, top, z + 0.00001, opacity);
        this.rect(view.front, pos.x + edge, pos.y + depth, block.width - edge * 2, height - edge, front, z + 0.00002, opacity);
    }

    private position(site: Point, block: TowerBlock, lift: number) {
        return {
            x: site.x + block.x - TOWER_BASE.width / 2,
            y: site.y + (block.y - TOWER_BASE.depth / 2) * DEPTH_SCALE - lift,
        };
    }

    private depth(id: DancerId, level: number) {
        return (TOWER_SITES[id].y + 7) / ARENA_SIZE.height + level * 0.0001;
    }

    private sprite() {
        const sprite = new Sprite({ texture: this.texture, anchor: [0, 0], renderPriority: 4 });
        sprite.visible = false;
        this.scene.add(sprite);
        return sprite;
    }

    private rect(sprite: Sprite, x: number, y: number, width: number, height: number, color: string, z: number, opacity: number) {
        sprite.visible = true;
        sprite.position = [x, worldY(y)];
        sprite.size = [width, height];
        sprite.color = color;
        sprite.z = z;
        sprite.opacity = opacity;
    }
}

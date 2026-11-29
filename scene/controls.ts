import type { Direction, MatchInput } from "../game/types";
import { DIRECTION_ICONS } from "../ui/art";

const KEYBOARD = {
    up: ["ArrowUp", "KeyW"],
    down: ["ArrowDown", "KeyS"],
    left: ["ArrowLeft", "KeyA"],
    right: ["ArrowRight", "KeyD"],
};
const DIRECTIONS: Direction[] = ["up", "left", "right", "down"];
const LOOKUP: Record<Direction, number> = { up: 1, left: 2, right: 4, down: 8 };

export class MatchControls {
    private readonly pointers = new Map<number, Direction>();
    private readonly buttons = new Map<Direction, UIButton>();
    private readonly pressed = signal(0);

    reset() {
        this.pointers.clear();
        this.pressed.value = 0;
    }

    input(): MatchInput {
        const active = new Set(this.pointers.values());
        for (const direction of DIRECTIONS) {
            if (KEYBOARD[direction].some((code) => Input.key(code))) active.add(direction);
        }
        let mask = 0;
        for (const direction of active) mask |= LOOKUP[direction];
        if (mask !== this.pressed.value) this.pressed.value = mask;
        return { up: active.has("up"), down: active.has("down"), left: active.has("left"), right: active.has("right") };
    }

    widget() {
        return UIWidget(
            UIColumn(
                this.direction("up"),
                UIRow(
                    this.direction("left"),
                    UIBox().style({ width: 43, $portrait: { width: 46 } }),
                    this.direction("right"),
                ),
                this.direction("down"),
            ).style({ alignItems: "center" }),
        ).style({
            bottom: "safe-bottom", left: "safe-left", paddingLeft: 18, paddingBottom: 10,
            $portrait: { paddingLeft: 9 },
        });
    }

    private direction(direction: Direction) {
        const [normal, pressed] = DIRECTION_ICONS[direction];
        const icon = UIImage(normal).style({ width: "100%", height: "100%" });
        effect(() => {
            icon.src = this.pressed.value & LOOKUP[direction] ? pressed : normal;
        });
        const button = UIButton(icon).style({
            width: 43, height: 43, padding: 0, $portrait: { width: 46, height: 46 },
        }).named(direction).onTouchStart((event) => {
            const pointer = event.pointerId;
            this.pointers.set(pointer, direction);
            const release = () => this.pointers.delete(pointer);
            event.track({
                claim: true,
                onEnd: release,
                onCancel: release,
                onMove: ({ clientX, clientY }) => {
                    const next = DIRECTIONS.find((candidate) => {
                        const bounds = this.buttons.get(candidate)?.getBoundingClientRect();
                        return bounds && bounds.left <= clientX && clientX < bounds.right &&
                            bounds.top <= clientY && clientY < bounds.bottom;
                    });
                    if (next) this.pointers.set(pointer, next);
                    else this.pointers.delete(pointer);
                },
            });
        });
        this.buttons.set(direction, button);
        return button;
    }
}

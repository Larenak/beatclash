import type { LanRoom } from "../network/client";
import { ACTOR_CELL, AUDIENCE_IMAGES, FIGHTER_IMAGES, STAGE_IMAGE } from "../scene/layout";
import { PORTRAITS } from "./art";
import { arenaPreview } from "./menu";
import { note, palette } from "./theme";

type Page = "home" | "play" | "settings" | "online" | "join" | "room" | "server";

function arcadeButton(label: string | (() => string), press: () => void, name: string, enabled = () => true) {
    return UIButton(UIText(label).style({
        color: "#ffe7bb", fontSize: 19, fontWeight: 800, textAlign: "center",
    })).named(name).onClick(() => { if (enabled()) press(); }).style({
        minHeight: 46, paddingHorizontal: 14, paddingVertical: 8, justifyContent: "center", alignItems: "center",
        borderRadius: 8, borderWidth: 4, borderColor: "#ffe0b0",
        bgGradient: "linear-gradient(180deg, #a02262, #530c39 32%, #420b32 87%, #881851)",
        opacity: () => enabled() ? 1 : 0.5,
        $pressed: { bgColor: "#ad356c", transform: "translateY(2px)" },
    });
}

function heading(text: string | (() => string)) {
    return UIText(text).style({
        color: "#ffe7bb", fontSize: 20, fontFamily: "monospace", fontWeight: 800, textAlign: "center",
    });
}

function portraitClub() {
    const band = (sourceTop: number, sourceHeight: number, top: number, height: number, sourceX = 228, width = 504) =>
        UIImage(STAGE_IMAGE).setSourceRect(sourceX, sourceTop, width, sourceHeight).style({
            position: "absolute", left: 0, width: "100%", top: `${top}%`, height: `${height}%`,
        });
    const sprite = (image: string, left: number, top: number, size: number, row = 0) =>
        UIImage(image).setSourceRect(0, row * ACTOR_CELL, ACTOR_CELL, ACTOR_CELL).style({
            position: "absolute", left: `${left}%`, top: `${top}%`, width: size, height: size,
        });

    return UIBox(
        band(0, 27, 0, 6),
        band(48, 132, 6, 13, 25, 263),
        band(26, 162, 19, 18),
        band(188, 162, 37, 7),
        band(350, 49, 44, 5, 114, 732),
        ...Array.from({ length: 6 }, (_, i) => band(399, 69, 49 + i * 8.5, 8.6, 115, 730)),
        sprite(FIGHTER_IMAGES.player, 14, 30.8, 78),
        sprite(FIGHTER_IMAGES.bot, 70, 30.8, 78),
        ...[
            { top: 48.5, spots: [0, 24, 41, 59, 86] },
            { top: 57, spots: [-1, 87] },
            { top: 64, spots: [2, 85] },
            { top: 71, spots: [-1, 17, 43, 66, 87] },
            { top: 78, spots: [5, 27, 51, 76] },
            { top: 85, spots: [0, 16, 39, 64, 87] },
            { top: 92, spots: [8, 27, 54, 75, 89] },
        ].flatMap(({ top, spots }, row) => spots.map((left, column) => {
            const index = row + column * 3;
            return sprite(AUDIENCE_IMAGES[index % AUDIENCE_IMAGES.length],
                left, top + (column % 3) * 0.8, 47 + index % 4 * 2, (row + column) % 4);
        })),
    ).style({ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, display: "none", $portrait: { display: "flex" } });
}

export function createHome(room: LanRoom, solo: () => void, ready: () => boolean,
    muted: () => boolean, toggleSound: () => void) {
    const page = signal<Page>("home");
    let codeInput: UIInput | undefined;
    let serverInput: UIInput | undefined;
    let visible = false;
    const go = (to: Page) => {
        if (page.value === "join" && to !== "join") {
            const input = codeInput;
            codeInput = undefined;
            input?.blur();
        }
        if (page.value === "server" && to !== "server") {
            const input = serverInput;
            serverInput = undefined;
            input?.blur();
        }
        page.value = to;
    };
    const roomStatus = () => note(room.status).style({ color: palette.warning, display: () => room.status() ? "flex" : "none" });
    const connect = async (host: boolean, code = "") => {
        if (await room.connect(host ? "host" : "guest", code)) go("room");
    };
    const onlinePage = () => room.usesServerSetting() && !room.serverAddress() ? "server" : "online";
    const back = () => {
        if (room.working()) return;
        switch (page.value) {
            case "room": room.leave(); go("online"); break;
            case "join": go("online"); break;
            case "server": go(room.serverAddress() ? "online" : "play"); break;
            case "online": go("play"); break;
            default: go("home");
        }
    };

    const member = (host: boolean) => {
        const present = () => host || Boolean(room.view()?.guest);
        return UIRow(
            UIImage(PORTRAITS[host ? "player" : "bot"]).style({ width: 38, height: 38, opacity: () => present() ? 1 : 0.3 }),
            UIColumn(
                UIText(() => host ? "Хост" : present() ? "Игрок 2" : "Свободно").style({ color: palette.text, fontSize: 14, fontWeight: 700 }),
                UIText(() => {
                    if (!present()) return "Ожидание игрока";
                    const own = room.seat === (host ? "host" : "guest");
                    const ready = host ? room.view()?.hostReady : room.view()?.guestReady;
                    return (own ? "Ты · " : "") + (ready ? "Готов" : "Не готов");
                }).style({ color: palette.player, fontSize: 11 }),
            ).style({ flex: 1, gap: 2 }),
            UIButton(UIText("×").style({ color: "#ffe7bb", fontSize: 24, textAlign: "center" }))
                .named("kick-guest").onClick(() => void room.kick()).style({
                    width: 36, height: 36, alignItems: "center", justifyContent: "center",
                    bgColor: "#701c41", borderRadius: 4,
                    display: () => !host && room.seat === "host" && present() &&
                        (room.view()?.startsIn === null || room.view()?.round?.ended) ? "flex" : "none",
                }),
        ).style({ flex: 1, minWidth: 0, gap: 7, alignItems: "center", padding: 6, bgColor: "#28192f", borderRadius: 5 });
    };
    const readyLabel = () => (room.seat === "host" ? room.view()?.hostReady : room.view()?.guestReady) ? "Отменить готовность" : "Готов";
    const readyEnabled = () => ready() && !!room.track() && !room.working() &&
        room.view()?.startsIn === null;

    const content = UIColumn(() => {
        switch (page.value) {
            case "home": return [
                arcadeButton("▶  Играть", () => go("play"), "play"),
                arcadeButton("⚙  Настройки", () => go("settings"), "settings"),
            ];
            case "play": return [
                heading("Режим игры"),
                arcadeButton("С ботом", solo, "play-bot"),
                arcadeButton("Онлайн", () => go(onlinePage()), "play-online"),
                arcadeButton("‹  Назад", back, "back"),
            ];
            case "settings": return [
                heading("Настройки"),
                arcadeButton(() => muted() ? "Звук выключен" : "Звук включён", toggleSound, "sound-setting"),
                arcadeButton("‹  Назад", back, "back"),
            ];
            case "online": return [
                heading("Онлайн"),
                arcadeButton(() => room.working() ? "Подключаемся…" : "Создать комнату", () => void connect(true), "create-room", () => !room.working()),
                arcadeButton("Присоединиться", () => go("join"), "join-room", () => !room.working()),
                ...(room.usesServerSetting() ? [arcadeButton("Адрес сервера", () => go("server"), "server-settings",
                    () => !room.working())] : []),
                roomStatus(),
                arcadeButton("‹  Назад", back, "back"),
            ];
            case "server": {
                const input = UIInput({
                    type: "url", placeholder: "192.168.0.107:4501", height: 46,
                    color: palette.text, bgColor: "#170f21", textAlign: "center", fontSize: 17,
                    borderWidth: 1, borderColor: palette.accent, borderRadius: 5,
                }).style({ enterKey: "go" }).named("server-address");
                input.value = room.serverAddress();
                serverInput = input;
                const save = (value: string) => {
                    if (page.value === "server" && serverInput === input && room.setServerAddress(value)) go("online");
                };
                return [
                    heading("Адрес сервера"),
                    input.onSubmit(save),
                    arcadeButton("Сохранить", () => save(input.value), "server-save"),
                    roomStatus(),
                    arcadeButton("‹  Назад", back, "back"),
                ];
            }
            case "join": {
                const cleanCode = (value: string) => value.replace(/[^0-9]/g, "").slice(0, 6);
                const input = UIInput({
                    type: "phone", placeholder: "Код комнаты", height: 46,
                    color: palette.text, bgColor: "#170f21", textAlign: "center", fontSize: 20, letterSpacing: 2,
                    borderWidth: 1, borderColor: palette.accent, borderRadius: 5,
                }).style({ enterKey: "go" }).named("room-code");
                codeInput = input;
                const submit = (value: string) => {
                    if (page.value !== "join" || codeInput !== input || room.working()) return;
                    const code = cleanCode(value);
                    input.blur();
                    void connect(false, code);
                };
                input.onChange((value) => {
                    if (codeInput !== input) return;
                    const code = cleanCode(value);
                    if (code !== value) input.value = code;
                }).onSubmit(submit);
                return [
                    heading("Код комнаты"),
                    input,
                    arcadeButton("Войти", () => submit(input.value), "enter-room", () => !room.working()),
                    roomStatus(),
                    arcadeButton("‹  Назад", back, "back"),
                ];
            }
            case "room": return [
                heading(() => "Код " + (room.view()?.code ?? "")),
                UIRow(member(true), member(false)).style({ gap: 6 }),
                note(() => room.view()?.track?.name ?? "Первый трек выбирает хост.").style({ lineClamp: 2 }),
                note(() => {
                    const bpm = room.track()?.rhythm?.bpm;
                    return bpm ? "≈ " + bpm + " BPM" : "";
                }).style({ display: () => room.track()?.rhythm?.bpm ? "flex" : "none" }),
                arcadeButton(() => room.working() ? "Загрузка…" : room.view()?.track ? "Заменить MP3" : "Выбрать MP3",
                    () => void room.pickTrack(), "room-track", () => !room.working()).style({
                    display: () => room.seat === "host" && room.view()?.startsIn === null ? "flex" : "none",
                }),
                note(() => {
                    const state = room.view();
                    if (state?.round?.ended) return "Ожидаем возвращения второго игрока.";
                    if (state?.startsIn != null) return "Старт через " + Math.max(1, Math.ceil(state.startsIn / 1000));
                    if (state?.track && !room.track()) return "Загружаем трек…";
                    if (!state?.guest) return "Передай код второму игроку.";
                    return "";
                }).style({ color: palette.player }),
                roomStatus(),
                arcadeButton(readyLabel, () => void room.ready(), "room-ready", readyEnabled)
                    .style({ display: () => room.view()?.startsIn === null ? "flex" : "none" }),
                arcadeButton("Выйти", back, "leave-room"),
            ];
        }
    }).style({ width: "100%", gap: 7 });

    const screen = UIScreen(
        UIBox(
            UIBox(arenaPreview(true)).style({
                position: "absolute", top: 0, left: 0, width: "100%",
                $portrait: { display: "none" },
            }),
            portraitClub(),
            UIRow(UIImage(asset("../assets/ui/logo.png")).style({
                width: "84%", maxWidth: 475, aspectRatio: 7.24, flexShrink: 0,
            })).style({ position: "absolute", top: "9%", width: "100%", justifyContent: "center" }),
            UIScrollable(UIColumn(
                UIBox(content).style({
                    width: "100%", maxWidth: () => page.value === "room" ? 408 : 330, padding: 10,
                    bgColor: () => page.value === "home" ? "#00000000" : "#160d20ed",
                    borderColor: "#693557", borderWidth: () => page.value === "home" ? 0 : 1, borderRadius: 7,
                }),
            ).style({ width: "100%", alignItems: "center", paddingHorizontal: 12, paddingBottom: 12 }))
                .style({
                    position: "absolute", left: 0, right: 0, bottom: 0, showScrollbar: false,
                    top: () => page.value === "home" ? "56%" : "22%",
                }),
        ).style({
            width: "100%", height: "100%", overflow: "hidden",
            bgGradient: "linear-gradient(180deg, #111421, #223c55 58%, #3292b9)",
        }),
    ).style({ bgColor: "#111421" }).named("beatclash-home").onBack(back)
        .onOpen(() => { visible = true; })
        .onClose(() => { visible = false; codeInput?.blur(); serverInput?.blur(); });

    function show(to: Page) {
        go(to);
        if (!visible) screen.open();
    }

    return {
        open: () => show("home"),
        openOnline: () => show(onlinePage()),
        restoreRoom: () => show(room.view() ? "room" : "online"),
    };
}

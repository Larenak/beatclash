import { ROUND_SECONDS } from "./rhythm";
import type { TrackRhythm } from "./rhythm";

export interface Track {
    name: string;
    source: ConstructorParameters<typeof AudioPlayer>[0];
    duration: number;
    rhythm?: TrackRhythm;
}

export function fileProblem(file: File): string | null {
    if (!file.name.toLowerCase().endsWith(".mp3")) return "Выбери файл MP3.";
    if (file.size <= 0 || file.size > 30 * 1024 * 1024) return "Размер MP3 должен быть от 1 байта до 30 МБ.";
    return null;
}

export function customTrack(file: File, rhythm?: TrackRhythm): Track {
    return { name: file.name, source: file, duration: ROUND_SECONDS, rhythm };
}

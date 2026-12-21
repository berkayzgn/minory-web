import type { NavKey } from "../constants/routes";
import type { Locale } from "../data/chords/catalog";

export const NAV: Record<Locale, Record<NavKey, string>> = {
  en: { chords: "Chords", tuner: "Tuner", metronome: "Metronome", repertoire: "Repertoire", recorder: "Recorder" },
  tr: { chords: "Akorlar", tuner: "Akort", metronome: "Metronom", repertoire: "Repertuvar", recorder: "Kayıt" },
};

export const TONE: Record<NavKey | "home", string> = {
  home: "bg-primary text-white",
  chords: "bg-teal text-ink",
  tuner: "bg-deep text-white",
  metronome: "bg-sun text-ink",
  repertoire: "bg-pink text-ink",
  recorder: "bg-ink text-white",
};

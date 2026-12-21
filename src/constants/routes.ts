/**
 * Dile göre sayfa adresleri. Router, prerender, sitemap, hreflang ve
 * dil düğmesi aynı tabloyu kullanır.
 */
import type { Locale } from "../data/chords/catalog";
import { alternateChordPath, chordsHubPath } from "./chordRoutes";

export const PAGE_KEYS = ["home", "tuner", "metronome", "repertoire", "recorder", "privacy"] as const;
export type PageKey = (typeof PAGE_KEYS)[number];

export const PATHS: Record<PageKey, Record<Locale, string>> = {
  home: { en: "/", tr: "/tr" },
  tuner: { en: "/tuner", tr: "/tr/akort-aleti" },
  metronome: { en: "/metronome", tr: "/tr/metronom" },
  repertoire: { en: "/repertoire", tr: "/tr/repertuvar" },
  recorder: { en: "/recorder", tr: "/tr/ses-kaydedici" },
  privacy: { en: "/privacy", tr: "/tr/gizlilik" },
};

export type NavKey = "tuner" | "metronome" | "chords" | "repertoire" | "recorder";
export const NAV_KEYS: NavKey[] = ["chords", "tuner", "metronome", "repertoire", "recorder"];

export function navPath(key: NavKey, locale: Locale): string {
  return key === "chords" ? chordsHubPath(locale) : PATHS[key][locale];
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/tr" || pathname.startsWith("/tr/") ? "tr" : "en";
}

/** Aynı sayfanın diğer dildeki adresi; bilinmeyen adreste o dilin ana sayfası */
export function alternatePath(pathname: string, target: Locale): string {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const key = PAGE_KEYS.find((k) => Object.values(PATHS[k]).includes(clean));
  if (key) return PATHS[key][target];
  return alternateChordPath(clean, target) ?? PATHS.home[target];
}

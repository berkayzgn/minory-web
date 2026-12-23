import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { alternatePath, NAV_KEYS, navPath, PATHS, type NavKey } from "../constants/routes";
import { isChordsPath } from "../constants/chordRoutes";
import { NAV, TONE } from "../content/common";
import type { Locale } from "../data/chords/catalog";
import { Icon } from "./ui/Icon";

const MENU = ["home", ...NAV_KEYS] as const;

export const LANG_KEY = "minory-lang";

export function Navbar({ locale }: { locale: Locale }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const other: Locale = locale === "tr" ? "en" : "tr";
  const active = (k: NavKey) => (k === "chords" ? isChordsPath(pathname) : pathname === navPath(k, locale));
  const tr = locale === "tr";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    // html'de overflow-x tanımlı olduğu için body'deki kilit sayfayı durdurmaz; kilit köke konur
    const root = document.documentElement;
    root.style.overflowY = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      root.style.overflowY = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <header className={`${open ? "fixed inset-x-0" : "sticky"} top-0 z-50 h-0 px-3 sm:px-6`}>
      <nav aria-label={tr ? "Ana menü" : "Main"} className="relative top-3 z-10 sm:top-4 mx-auto flex h-[3.75rem] max-w-[73rem] items-center gap-1 rounded-full bg-white pl-2 pr-2 text-ink shadow-[0_10px_34px_rgba(23,23,27,.16)]">
        <Link to={PATHS.home[locale]} className="mr-auto flex items-center gap-2.5 rounded-full pr-3">
          <img src="/icon-192.png" alt="" width={44} height={44} className="h-11 w-11" />
          <span translate="no" className="whitespace-nowrap font-display text-lg font-extrabold tracking-tight">
            Minory <span className="text-primary">Studio</span>
          </span>
        </Link>
        <div className="hidden items-center lg:flex">
          {NAV_KEYS.map((k) => (
            <Link key={k} to={navPath(k, locale)} aria-current={active(k) ? "page" : undefined} className={`rounded-full px-4 py-2.5 text-[0.9375rem] font-bold transition-colors ${active(k) ? "bg-ink/10" : "hover:bg-ink/5"}`}>
              {NAV[locale][k]}
            </Link>
          ))}
        </div>
        <Link
          to={alternatePath(pathname, other)}
          onClick={() => localStorage.setItem(LANG_KEY, other)}
          hrefLang={other}
          aria-label={tr ? "Switch to English" : "Türkçe'ye geç"}
          className="grid h-11 w-11 place-items-center rounded-full text-sm font-extrabold hover:bg-ink/5"
        >
          {other.toUpperCase()}
        </Link>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? (tr ? "Menüyü kapat" : "Close menu") : tr ? "Menüyü aç" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white lg:hidden">
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 overflow-y-auto overscroll-contain bg-paper px-3 pb-3 pt-[5.25rem] sm:px-6 sm:pb-6 sm:pt-[5.75rem] lg:hidden">
          <div className="grid h-full min-h-[24rem] auto-rows-fr grid-cols-2 gap-2.5">
            {MENU.map((k) => {
              const on = k === "home" ? pathname === PATHS.home[locale] : active(k);
              return (
                <Link key={k} to={k === "home" ? PATHS.home[locale] : navPath(k, locale)} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className={`${TONE[k]} flex flex-col justify-between rounded-3xl p-5 font-display text-xl font-extrabold focus-visible:-outline-offset-8`}>
                  <span className="flex items-center justify-between">
                    <Icon name={k} className="h-7 w-7" />
                    {on && <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-current" />}
                  </span>
                  {k === "home" ? (tr ? "Ana sayfa" : "Home") : NAV[locale][k]}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

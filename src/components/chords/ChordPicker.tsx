import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ChordEntry, Locale } from "../../data/chords/catalog";
import { NOTE_SEQUENCE, SOLFEGE } from "../../data/chords/theory";
import { typeLabel } from "../../seo/chordCopy";
import { Icon } from "../ui/Icon";

/** `to` verilirse bağlantı (akor sayfası), yoksa düğme (sayfa içi bulucu) */
export interface Pick { to?: string; onPick?: () => void }

function Choice({ pick, on, label, className, children }: { pick: Pick; on: boolean; label?: string; className: string; children: ReactNode }) {
  return pick.to
    ? <Link to={pick.to} state={{ keepScroll: true }} aria-current={on ? "page" : undefined} aria-label={label} className={className}>{children}</Link>
    : <button type="button" onClick={pick.onPick} aria-pressed={on} aria-label={label} className={className}>{children}</button>;
}

export function InstrumentSwitch({ items, label, tight = false }: { items: { name: string; on: boolean; pick: Pick }[]; label: string; tight?: boolean }) {
  return (
    <div role="group" aria-label={label} className={`flex max-w-[34rem] border-b border-ink/20 ${tight ? "justify-between sm:justify-start sm:gap-6" : "gap-6"}`}>
      {items.map((x) => (
        <Choice key={x.name} pick={x.pick} on={x.on} className={`-mb-px min-h-[2.75rem] border-b-[3px] pt-2 font-display font-bold ${tight ? "text-[.95rem] sm:text-lg" : "text-lg"} transition-colors ${x.on ? "border-ink" : "border-transparent text-ink/70 hover:border-ink/40 hover:text-ink"}`}>{x.name}</Choice>
      ))}
    </div>
  );
}

const WHITE = NOTE_SEQUENCE.filter((n) => !n.includes("#"));

/** Kök ses seçimi: bir piyano oktavı */
export function RootKeys({ root, pick, locale, label }: { root: string; pick: (root: string) => Pick; locale: Locale; label: string }) {
  const tr = locale === "tr";
  const name = (n: string) => (tr ? `${n} (${SOLFEGE[n]})` : n);
  return (
    <div role="group" aria-label={label} className="relative h-[6.1rem] max-w-[34rem] lg:h-[7.5rem]">
      <div className="grid h-full grid-cols-7 gap-[2px] overflow-hidden rounded-b-xl rounded-t-[4px]">
        {WHITE.map((n) => {
          const on = n === root;
          return (
            <Choice key={n} pick={pick(n)} on={on} label={name(n)} className={`flex flex-col items-center justify-end pb-2 font-display text-lg font-extrabold leading-none transition-colors focus-visible:-outline-offset-4 ${on ? "bg-primary text-white" : "bg-white hover:bg-[#E3DAFA]"}`}>
              {n}{tr && <small className="mt-1 font-sans text-[11px] font-semibold opacity-80">{SOLFEGE[n]}</small>}
            </Choice>
          );
        })}
      </div>
      {NOTE_SEQUENCE.filter((n) => n.includes("#")).map((n) => {
        const on = n === root;
        return (
          <div key={n} className="absolute top-0 h-[58%] w-[9.4%] -translate-x-1/2" style={{ left: `${((WHITE.indexOf(n[0] as "C") + 1) / 7) * 100}%` }}>
            <Choice pick={pick(n)} on={on} label={name(n)} className={`flex h-full w-full items-end justify-center rounded-b-lg pb-2 font-display text-sm font-bold leading-none text-white transition-colors ${on ? "bg-primary ring-2 ring-white" : "bg-ink hover:bg-deep"}`}>{n}</Choice>
          </div>
        );
      })}
    </div>
  );
}

const FAMILIES: { en: string; tr: string; ids: string[] }[] = [
  { en: "Basic", tr: "Temel", ids: ["major", "minor", "5"] },
  { en: "Sevenths", tr: "Yedili", ids: ["7", "maj7", "m7", "7b5", "7#9", "9"] },
  { en: "Sus and add", tr: "Sus ve add", ids: ["sus2", "sus4", "7sus4", "add9", "madd9"] },
  { en: "Diminished", tr: "Eksik", ids: ["dim", "dim7"] },
];

/** Mobilde ilk bakışta görünen tipler; kalanı düğmeyle açılır */
const COMMON = ["major", "minor", "7", "m7", "maj7", "sus2", "sus4"];

/** Akor tipleri, gerçek adlarıyla (Am, Am7, Asus4). Mobilde sade tuşlar, masaüstünde ailelere göre satırlar */
export function TypeList({ chords, current, pick, locale, label }: { chords: ChordEntry[]; current: string; pick: (c: ChordEntry) => Pick; locale: Locale; label: string }) {
  const [all, setAll] = useState(false);
  const families = FAMILIES.map((f) => ({ name: f[locale], list: f.ids.flatMap((id) => chords.find((c) => c.type.id === id) ?? []) })).filter((f) => f.list.length > 0);
  const open = all || !COMMON.includes(current);
  const extra = chords.some((c) => !COMMON.includes(c.type.id));
  return (
    <div role="group" aria-label={label} className="grid max-w-[34rem] grid-cols-4 gap-1 lg:block lg:divide-y lg:divide-ink/15">
      {families.map((f) => (
        <div key={f.name} className="contents lg:grid lg:grid-cols-[6.5rem_1fr] lg:items-baseline lg:gap-2 lg:py-1">
          <p className="hidden text-sm font-semibold text-ink/75 lg:block">{f.name}</p>
          <div className="contents lg:-ml-2 lg:flex lg:flex-wrap">
            {f.list.map((c) => {
              const on = c.type.id === current;
              const hidden = !open && !COMMON.includes(c.type.id) ? "max-lg:hidden" : "";
              return <Choice key={c.slug} pick={pick(c)} on={on} label={`${c.name}, ${typeLabel(c.type, locale)}`} className={`grid min-h-[2.875rem] place-items-center whitespace-nowrap rounded-xl font-display text-[1.0625rem] font-bold tracking-tight transition-colors lg:block lg:min-h-[2.25rem] lg:rounded-lg lg:px-2 lg:text-base lg:leading-[2.25rem] lg:tracking-normal ${hidden} ${on ? "bg-ink text-white" : "active:bg-white/60 lg:hover:bg-white/60"}`}>{c.name}</Choice>;
            })}
          </div>
        </div>
      ))}
{extra && !open && <button type="button" onClick={() => setAll(true)} aria-expanded="false" className="flex min-h-[2.875rem] items-center justify-center gap-1 rounded-xl font-display text-[1.0625rem] font-bold tracking-tight active:bg-white/60 lg:hidden">{locale === "tr" ? "Diğer" : "More"}<Icon name="right" className="h-4 w-4 rotate-90" /></button>}
    </div>
  );
}

import { useState, type ReactNode } from "react";
import { chordsForInstrument, findChord, INSTRUMENTS, instrumentName, rootSlug, type InstrumentId, type Locale } from "../../data/chords/catalog";
import { CHORD_TYPES } from "../../data/chords/theory";
import { typeDescription } from "../../seo/chordCopy";
import { InstrumentSwitch, RootKeys, TypeList } from "./ChordPicker";
import { VoicingPlayer } from "./VoicingPlayer";

const T = {
  en: { inst: "Instrument", root: "Root note", type: "Chord type", notes: "Notes" },
  tr: { inst: "Enstrüman", root: "Kök ses", type: "Akor tipi", notes: "Notalar" },
};

/** Ana sayfada mobilde tuş takımı yerine gösterilen, en çok çalınan akorlar */
const POPULAR: [string, string][] = [["C", "major"], ["G", "major"], ["D", "major"], ["E", "major"], ["A", "minor"], ["E", "minor"], ["D", "minor"], ["F", "major"]];

/** Sayfadan ayrılmadan akor bulma: enstrüman × kök ses × tip */
export function ChordFinder({ locale, fixed, simple, lead, children }: { locale: Locale; fixed?: InstrumentId; simple?: boolean; lead?: string; children?: ReactNode }) {
  const t = T[locale];
  const [inst, setInst] = useState<InstrumentId>(fixed ?? "guitar");
  const [root, setRoot] = useState("A");
  const [type, setType] = useState("minor");
  const id = fixed ?? inst;
  const types = CHORD_TYPES.filter((x) => chordsForInstrument(id).some((c) => c.root === root && c.type.id === x.id));
  const cur = types.find((x) => x.id === type) ?? types[0];
  const entry = cur && findChord(id, `${rootSlug(root)}-${cur.slug}`);
  if (!entry) return null;

  // Üstten hizalı: açıklamanın satır sayısı değişince tuşlar yerinden oynamaz.
  // Mobilde sıra: başlık, akor kartı, seçim tuşları. Seçince sonuç gözünün önünde değişir.
  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_minmax(0,22rem)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-5">
      <div className="min-w-0">
        {children}
        {!fixed && <InstrumentSwitch label={t.inst} items={INSTRUMENTS.map((x) => ({ name: instrumentName(x, locale), on: x.id === id, pick: { onPick: () => setInst(x.id) } }))} />}
      </div>
      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <VoicingPlayer entry={entry} locale={locale} simple={simple}>
          <div className="flex items-baseline justify-between gap-x-3 whitespace-nowrap">
            <p className="font-display text-3xl font-extrabold leading-tight">{entry.name}</p>
            <p className="font-bold text-ink/70"><span className="sr-only">{t.notes}: </span>{entry.notes.join("  ")}</p>
          </div>
        </VoicingPlayer>
      </div>
      {simple && (
        <div role="group" aria-label={t.type} className="mt-1 grid grid-cols-4 gap-2 lg:hidden">
          {POPULAR.map(([r, ty]) => {
            const on = r === root && ty === cur.id;
            return (
              <button key={r + ty} type="button" aria-pressed={on} onClick={() => { setRoot(r); setType(ty); }} className={`h-12 rounded-2xl font-display text-lg font-extrabold ${on ? "bg-ink text-white" : "bg-white text-ink"}`}>{r}{ty === "minor" ? "m" : ""}</button>
            );
          })}
        </div>
      )}
      <div className={`min-w-0 ${simple ? "hidden lg:block" : ""}`}>
        <div className="mb-2 mt-1 lg:mb-3 lg:mt-0"><RootKeys root={root} pick={(r) => ({ onPick: () => setRoot(r) })} locale={locale} label={t.root} /></div>
        <TypeList chords={chordsForInstrument(id).filter((c) => c.root === root)} current={cur.id} pick={(c) => ({ onPick: () => setType(c.type.id) })} locale={locale} label={t.type} />
        <p className="mt-3 hidden max-w-[34rem] text-sm leading-relaxed text-ink/85 lg:block">{typeDescription(cur.id, locale)}</p>
        {lead && <p className="mt-5 text-lg leading-relaxed sm:hidden">{lead}</p>}
      </div>
    </div>
  );
}

import { useEffect, useState, type ReactNode } from "react";
import type { ChordEntry, Locale } from "../../data/chords/catalog";
import { voicingsFor } from "../../data/chords/voicings";
import { playVoicing, warmVoicing } from "../../lib/chordAudio";
import { Icon } from "../ui/Icon";
import { ChordBox } from "./ChordBox";

const T = {
  en: { play: "Play chord", slow: "Note by note", pos: "Position", prev: "Previous position", next: "Next position", lefty: "Left-handed" },
  tr: { play: "Akoru dinle", slow: "Tek tek çal", pos: "Pozisyon", prev: "Önceki pozisyon", next: "Sonraki pozisyon", lefty: "Solak" },
};

/** Büyük diyagram: pozisyonlar arasında gezinme, dinleme, solak görünümü */
export function VoicingPlayer({ entry, locale, simple, children }: { entry: ChordEntry; locale: Locale; /** Mobilde pozisyon ve solak satırı gizlenir */ simple?: boolean; children?: ReactNode }) {
  const t = T[locale];
  const voicings = voicingsFor(entry);
  const key = `${entry.instrument}/${entry.slug}`;
  const [state, setState] = useState({ key, i: 0 });
  const [lefty, setLefty] = useState(false);
  const i = state.key === key ? state.i : 0;
  const v = voicings[i];
  useEffect(() => { if (v) warmVoicing(entry.instrument, v); }, [entry.instrument, v]);
  if (!v) return null;
  const go = (d: number) => setState({ key, i: (i + d + voicings.length) % voicings.length });
  const nav = "grid h-11 w-11 place-items-center rounded-full bg-ink/[.07] hover:bg-ink/15";
  const piano = v.kind === "piano";

  const btn = "btn whitespace-nowrap !gap-1.5 !px-2";
  const buttons = (
    <>
      <button type="button" onClick={() => playVoicing(entry.instrument, v)} className={`${btn} bg-primary text-white hover:bg-deep`}><Icon name="play" className="h-4 w-4 flex-none" />{t.play}</button>
      <button type="button" onClick={() => playVoicing(entry.instrument, v, { slow: true })} className={`${btn} bg-ink/[.07] hover:bg-ink/15`}>{t.slow}</button>
    </>
  );
  const diagram = <ChordBox instrument={entry.instrument} voicing={v} lefty={lefty} title={`${entry.name}, ${t.pos} ${i + 1}`} />;
  const card = "min-h-[16rem] max-w-[34rem] rounded-3xl bg-white p-4 text-ink shadow-float lg:p-5";

  if (piano) {
    return (
      <div className={`${card} flex flex-col justify-center lg:block`}>
        {children}
        {/* Klavye genişliği akora göre değişir; yükseklik sabit ki sayfa oynamasın */}
        <div className={`my-1 lg:my-5 lg:h-[12rem] [&>svg]:h-full ${children ? "h-[8rem]" : "h-[9.5rem]"}`}>{diagram}</div>
        <div className="mt-2 grid grid-cols-2 gap-2">{buttons}</div>
      </div>
    );
  }
  // Mobilde oklar şemanın iki yanında; masaüstünde altında
  return (
    <div className={`${card} grid grid-cols-[2.75rem_1fr_1fr_2.75rem] items-center gap-y-1`}>
      {children && <div className="col-span-4">{children}</div>}
      <button type="button" className={`${nav} lg:order-2`} onClick={() => go(-1)} aria-label={t.prev} disabled={voicings.length < 2}><Icon name="left" /></button>
      <div className="col-span-2 mx-auto w-full max-w-[10.25rem] lg:order-1 lg:col-span-4 lg:max-w-[14.5rem]">{diagram}</div>
      <button type="button" className={`${nav} lg:order-4`} onClick={() => go(1)} aria-label={t.next} disabled={voicings.length < 2}><Icon name="right" /></button>
      <p className={`col-span-2 font-bold lg:order-3 lg:text-center ${simple ? "max-lg:sr-only" : ""}`} role="status">{t.pos} {i + 1} / {voicings.length}</p>
      <label className={`col-span-2 min-h-[2.75rem] cursor-pointer items-center justify-end gap-2 font-semibold lg:order-6 lg:col-span-4 lg:-mb-2 lg:mt-1 lg:justify-center ${simple ? "hidden lg:flex" : "flex"}`}>
        <input type="checkbox" className="h-5 w-5 accent-primary" checked={lefty} onChange={(e) => setLefty(e.target.checked)} />{t.lefty}
      </label>
      <div className="col-span-4 grid grid-cols-2 gap-2 lg:order-5 lg:mt-2">{buttons}</div>
    </div>
  );
}

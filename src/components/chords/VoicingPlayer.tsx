import { useState, type ReactNode } from "react";
import type { ChordEntry, Locale } from "../../data/chords/catalog";
import { voicingsFor } from "../../data/chords/voicings";
import { playVoicing } from "../../lib/chordAudio";
import { Icon } from "../ui/Icon";
import { ChordBox } from "./ChordBox";

const T = {
  en: { play: "Play chord", slow: "Note by note", pos: "Position", prev: "Previous position", next: "Next position", lefty: "Left-handed" },
  tr: { play: "Akoru dinle", slow: "Tek tek çal", pos: "Pozisyon", prev: "Önceki pozisyon", next: "Sonraki pozisyon", lefty: "Solak" },
};

/** Büyük diyagram: pozisyonlar arasında gezinme, dinleme, solak görünümü */
export function VoicingPlayer({ entry, locale, children }: { entry: ChordEntry; locale: Locale; children?: ReactNode }) {
  const t = T[locale];
  const voicings = voicingsFor(entry);
  const key = `${entry.instrument}/${entry.slug}`;
  const [state, setState] = useState({ key, i: 0 });
  const [lefty, setLefty] = useState(false);
  const i = state.key === key ? state.i : 0;
  const v = voicings[i];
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
  // Mobilde şema solda, düğmeler sağda (seçim tuşlarıyla aynı ekrana sığar); masaüstünde alt alta
  return (
    <div className={`${card} grid grid-cols-[8.75rem_1fr] items-center gap-x-4 lg:flex lg:flex-col lg:items-stretch`}>
      <div className="lg:contents">
        <div className="lg:order-2 lg:mx-auto lg:w-full lg:max-w-[14.5rem]">{diagram}</div>
        <label className="flex min-h-[2.75rem] cursor-pointer items-center justify-center gap-2 font-semibold lg:order-5 lg:-mb-2 lg:mt-1.5">
          <input type="checkbox" className="h-5 w-5 accent-primary" checked={lefty} onChange={(e) => setLefty(e.target.checked)} />{t.lefty}
        </label>
      </div>
      <div className="lg:contents">
        {children && <div className="mb-2 lg:order-1">{children}</div>}
        <div className="grid gap-2 lg:order-4 lg:grid-cols-2">{buttons}</div>
        <div className="mt-2 flex items-center justify-between lg:order-3 lg:mb-3 lg:mt-1">
          <button type="button" className={nav} onClick={() => go(-1)} aria-label={t.prev} disabled={voicings.length < 2}><Icon name="left" /></button>
          <p className="font-bold" role="status"><span className="sr-only lg:not-sr-only">{t.pos} </span>{i + 1} / {voicings.length}</p>
          <button type="button" className={nav} onClick={() => go(1)} aria-label={t.next} disabled={voicings.length < 2}><Icon name="right" /></button>
        </div>
      </div>
    </div>
  );
}

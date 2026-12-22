import { useEffect, useRef, useState } from "react";
import type { ChordEntry, Locale } from "../../data/chords/catalog";
import { voicingsFor } from "../../data/chords/voicings";
import { playVoicing, warmVoicing } from "../../lib/chordAudio";
import { progressionsFor } from "../../lib/progressions";
import { Icon } from "../ui/Icon";
import { MiniChord } from "./MiniChord";

const STEP = 1500;

export function Progressions({ entry, locale }: { entry: ChordEntry; locale: Locale }) {
  const list = progressionsFor(entry);
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(-1);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { clearTimeout(timer.current); setStep(-1); setPick(0); }, [entry.slug, entry.instrument]);
  const cur = list[pick] ?? list[0];
  if (!cur) return null;
  const tr = locale === "tr";

  const run = (i: number) => {
    if (i >= cur.chords.length) return setStep(-1);
    setStep(i);
    playVoicing(entry.instrument, voicingsFor(cur.chords[i])[0]);
    timer.current = window.setTimeout(() => run(i + 1), STEP);
  };
  const stop = () => { clearTimeout(timer.current); setStep(-1); };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        {list.map((p, i) => (
          <button key={p.numerals} type="button" aria-pressed={p === cur} onClick={() => { stop(); setPick(i); }} className={`min-h-[2.75rem] whitespace-nowrap border-b-[3px] font-display text-base font-bold sm:text-lg ${p === cur ? "border-ink" : "border-transparent text-ink/65 hover:border-ink/40 hover:text-ink"}`}>{p.numerals}</button>
        ))}
        <button type="button" onPointerEnter={() => cur.chords.forEach((c) => warmVoicing(entry.instrument, voicingsFor(c)[0]))} onClick={() => (step >= 0 ? stop() : run(0))} className="btn bg-primary text-white hover:bg-deep sm:ml-auto">
          <Icon name={step >= 0 ? "stop" : "play"} className="h-4 w-4" />{step >= 0 ? (tr ? "Durdur" : "Stop") : tr ? "Yürüyüşü dinle" : "Play progression"}
        </button>
      </div>
      <div className={`grid gap-3 ${entry.instrument === "piano" ? "sm:grid-cols-2 xl:grid-cols-4" : "grid-cols-2 lg:grid-cols-4"}`}>
        {cur.chords.map((c, i) => <MiniChord key={i} entry={c} locale={locale} active={i === step} />)}
      </div>
    </div>
  );
}

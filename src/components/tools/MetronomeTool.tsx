import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "../../data/chords/catalog";
import { audio, click } from "../../lib/audio";
import { Icon } from "../ui/Icon";

const MARKS: [number, string][] = [[40, "Grave"], [60, "Largo"], [76, "Adagio"], [108, "Andante"], [120, "Moderato"], [156, "Allegro"], [176, "Vivace"], [200, "Presto"], [999, "Prestissimo"]];
const tempoName = (bpm: number) => MARKS.find(([max]) => bpm < max)![1];
const T = {
  en: { start: "Start", stop: "Stop", tap: "Tap tempo", beats: "Beats per bar", slower: "Slower", faster: "Faster" },
  tr: { start: "Başlat", stop: "Durdur", tap: "Tempoya dokun", beats: "Ölçüdeki vuruş", slower: "Yavaşlat", faster: "Hızlandır" },
};
const N = 72;

export function MetronomeTool({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [bpm, setBpmRaw] = useState(100);
  const [sig, setSig] = useState(4);
  const [on, setOn] = useState(false);
  const [beat, setBeat] = useState(-1);
  const live = useRef({ bpm, sig });
  live.current = { bpm, sig };
  const taps = useRef<number[]>([]);
  const setBpm = useCallback((v: number) => setBpmRaw(Math.max(30, Math.min(240, Math.round(v)))), []);

  // Vuruşlar ses saatine göre önceden planlanır; sekme yavaşlasa da tempo kaymaz
  useEffect(() => {
    if (!on) return;
    const ac = audio();
    let next = ac.currentTime + 0.08;
    let b = 0;
    const queue: { at: number; b: number }[] = [];
    const id = setInterval(() => {
      if (next < ac.currentTime) next = ac.currentTime + 0.05;
      while (next < ac.currentTime + 0.15) {
        const n = b % live.current.sig;
        click(next, n === 0);
        queue.push({ at: next, b: n });
        next += 60 / live.current.bpm;
        b = n + 1;
      }
    }, 25);
    let raf = 0;
    const tick = () => {
      while (queue.length && queue[0].at <= ac.currentTime) setBeat(queue.shift()!.b);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { clearInterval(id); cancelAnimationFrame(raf); setBeat(-1); };
  }, [on]);

  const tap = () => {
    const now = performance.now();
    taps.current = [...taps.current.filter((x) => now - x < 6000), now].slice(-6);
    if (taps.current.length > 1 && now - taps.current[taps.current.length - 2] > 2100) taps.current = [now];
    const n = taps.current.length;
    if (n > 1) setBpm((60000 * (n - 1)) / (now - taps.current[0]));
  };

  const lit = Math.round(((bpm - 30) / 210) * N);
  const round = "grid h-14 w-14 flex-none place-items-center rounded-full bg-ink/[.07] font-display text-3xl font-bold hover:bg-ink/10";
  return (
    <div className="rounded-[2rem] bg-white p-5 text-ink shadow-float sm:p-8">
      <button type="button" onClick={tap} className="relative mx-auto block aspect-square w-full max-w-[20.625rem] rounded-full" aria-label={t.tap}>
        <svg viewBox="-160 -160 320 320" className="absolute inset-0" aria-hidden="true">
          <circle r="126" fill={beat === 0 ? "#6C1FDE" : beat > 0 ? "#DCCBFF" : "#F1F1F4"} style={{ transition: "fill .12s" }} />
          {Array.from({ length: N }, (_, i) => {
            const a = ((135 + (i / (N - 1)) * 270) * Math.PI) / 180;
            const c = Math.cos(a), s = Math.sin(a);
            return <line key={i} x1={(c * 136).toFixed(2)} y1={(s * 136).toFixed(2)} x2={(c * 154).toFixed(2)} y2={(s * 154).toFixed(2)} stroke={i < lit ? "#6C1FDE" : "#DEDEE4"} strokeWidth="4.5" strokeLinecap="round" />;
          })}
        </svg>
        <span className={`relative grid h-full place-content-center text-center ${beat === 0 ? "text-white" : ""}`}>
          <span className="font-display text-[6rem] font-extrabold leading-none tracking-tighter tabular-nums">{bpm}</span>
          <span className="mt-1 text-lg font-bold">{tempoName(bpm)}</span>
          <span className="mt-1 text-sm font-semibold opacity-75">{t.tap}</span>
        </span>
      </button>

      <div className="my-5 flex items-center gap-3">
        <button type="button" className={round} onClick={() => setBpm(bpm - 1)} aria-label={t.slower}>−</button>
        <input type="range" min={30} max={240} value={bpm} onChange={(e) => setBpm(+e.target.value)} aria-label="BPM" className="h-11 min-w-0 flex-1 accent-primary" />
        <button type="button" className={round} onClick={() => setBpm(bpm + 1)} aria-label={t.faster}>+</button>
      </div>

      <div className="mb-5 flex justify-center gap-3" aria-hidden="true">
        {Array.from({ length: sig }, (_, i) => <span key={i} className={`h-5 w-5 rounded-full transition-transform duration-75 ${i === beat ? "scale-125 bg-primary" : "bg-ink/15"}`} />)}
      </div>
      <div role="group" aria-label={t.beats} className="mb-5 grid grid-cols-6 border-b border-ink/20">
        {[2, 3, 4, 5, 6, 7].map((n) => <button key={n} type="button" aria-pressed={n === sig} onClick={() => setSig(n)} className={`-mb-px min-h-[2.75rem] border-b-[3px] font-display text-lg font-bold tabular-nums ${n === sig ? "border-ink" : "border-transparent text-ink/65 hover:border-ink/40 hover:text-ink"}`}>{n}/{n === 6 ? 8 : 4}</button>)}
      </div>
      <button type="button" onClick={() => { audio(); setOn(!on); }} className={`btn w-full !min-h-[3.625rem] text-lg text-white ${on ? "bg-ink" : "bg-primary hover:bg-deep"}`}>
        <Icon name={on ? "stop" : "play"} />{on ? t.stop : t.start}
      </button>
    </div>
  );
}

import { useEffect, useRef } from "react";
import type { Locale } from "../data/chords/catalog";
import { NOTE_SEQUENCE, SOLFEGE } from "../data/chords/theory";
import { audioUnlocked, midiToHz, pluck, warmUp, type SoundId } from "../lib/audio";

const GUITAR = [40, 45, 50, 55, 59, 64];

interface Props {
  locale: Locale;
  notes?: number[];
  sound?: SoundId;
  /** Tuner'da: şu an duyulan tel ve akordu tamamlanan teller */
  target?: number | null;
  done?: number[];
  /** Üzerinden geçince de ses versin mi (akort sırasında mikrofonu karıştırır) */
  hover?: boolean;
  compact?: boolean;
}

/** Çalınabilir teller. İlk tıklamadan sonra üzerinden geçmek de ses verir. */
export function Strings({ locale, notes = GUITAR, sound = "guitar", target = null, done = [], hover = true, compact = false }: Props) {
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const amp = useRef<number[]>([]);
  const raf = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  const byMouse = useRef(false);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Bölüm ekrana yaklaşınca sesler hazırlanır
  const noteKey = notes.join();
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      warmUp(sound, noteKey.split(",").map(Number));
      io.disconnect();
    }, { rootMargin: "1200px" });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, [sound, noteKey]);

  const draw = () => {
    let alive = false;
    const t = performance.now();
    amp.current = Array.from(amp.current, (a = 0, i) => {
      const y = a > 0.3 ? 30 + Math.sin(t / (13 - i)) * a : 30;
      paths.current[i]?.setAttribute("d", `M0 30 Q500 ${30 + (y - 30) * 2} 1000 30`);
      if (a > 0.3) alive = true;
      return a > 0.3 ? a * 0.965 : 0;
    });
    raf.current = alive ? requestAnimationFrame(draw) : 0;
  };
  const hit = (i: number) => {
    amp.current[i] = 13;
    pluck(notes[i], sound);
    if (!raf.current) raf.current = requestAnimationFrame(draw);
  };

  const lo = Math.min(...notes), hi = Math.max(...notes);
  return (
    <div ref={root} className="select-none">
      {notes.map((m, i) => {
        const n = NOTE_SEQUENCE[m % 12];
        const tuned = done.includes(m);
        const tone = tuned ? "text-[#15803D]" : target === m ? "text-primary" : "";
        return (
          <button key={i} type="button" 
            // Fare: basar basmaz. Dokunmatik: kaydırırken ses çıkmasın diye dokunuş tamamlanınca
            onPointerDown={(e) => { byMouse.current = e.pointerType === "mouse"; if (byMouse.current && e.button === 0) hit(i); }}
            onClick={(e) => { if (!byMouse.current || e.detail === 0) hit(i); }}
            onPointerEnter={(e) => hover && e.pointerType === "mouse" && audioUnlocked() && hit(i)}
            className={`group touch-manipulation flex w-full items-center gap-4 transition-colors sm:gap-6 ${compact ? "h-11 hover:text-primary" : "h-[3.75rem]"} ${tone}`} aria-label={`${n} ${midiToHz(m).toFixed(1)} Hz`}>
            <span className={`text-left font-display font-extrabold ${compact ? "w-14 text-xl" : "w-14 text-2xl sm:w-24"}`}>{n}{locale === "tr" && <small className={`ml-2 text-sm font-semibold opacity-75 ${compact ? "" : "hidden sm:inline"}`}>{SOLFEGE[n].replace(" diyez", "#")}</small>}</span>
            <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="h-full min-w-0 flex-1" aria-hidden="true">
              <path ref={(el) => { paths.current[i] = el; }} d="M0 30 Q500 30 1000 30" fill="none" stroke="currentColor" strokeWidth={(6.5 - ((m - lo) / (hi - lo)) * 5) * (compact ? 0.8 : 1)} vectorEffect="non-scaling-stroke" />
            </svg>
            <span className={`text-right text-sm font-bold tabular-nums ${compact ? "w-16" : "w-20"}`}>{midiToHz(m).toFixed(1)} Hz</span>
          </button>
        );
      })}
    </div>
  );
}

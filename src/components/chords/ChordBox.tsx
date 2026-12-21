import type { InstrumentId } from "../../data/chords/catalog";
import type { FretVoicing, Voicing } from "../../data/chords/voicings";
import { findBarres } from "./diagramTheme";
import { PianoKeyboard } from "./PianoKeyboard";

/**
 * Standart dikey akor şeması: kalın tel solda, üst eşik yukarıda.
 * Perdeler gerçek numarasıyla hesaplanır; 5. perdeye sığmayan basışlarda
 * şema en düşük basılan perdeden başlar ve numarası yanda yazar.
 */
function FretBox({ v, strings, title, lefty, compact }: { v: FretVoicing; strings: 4 | 6; title: string; lefty: boolean; compact: boolean }) {
  const real = v.fingering.map((f) => (f.type === "played" ? { ...f, fret: f.fret + v.fretOffset } : f));
  const frets = real.filter((f) => f.type === "played").map((f) => f.fret);
  const max = Math.max(1, ...frets);
  const start = max <= 5 ? 1 : Math.min(...frets);
  const rows = Math.max(compact ? 4 : 5, max - start + 1);

  const gx = strings === 6 ? 30 : 42;
  const gy = 38;
  const left = 34;
  const top = 34;
  const W = left * 2 + gx * (strings - 1);
  const H = top + gy * rows + 14;
  // Gitarda indeks 0 kalın Mi (sol); ukulelede 0 ince La (sağ)
  const x = (s: number) => {
    const col = strings === 6 ? s : strings - 1 - s;
    return left + gx * (lefty ? strings - 1 - col : col);
  };
  const y = (fret: number) => top + gy * (fret - start + 0.5);
  const barres = findBarres(real);
  const inBarre = (f: { fret: number; finger?: number }) => barres.some((b) => b.fret === f.fret && b.finger === f.finger);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="h-auto w-full">
      <title>{title}</title>
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={i} x1={left} x2={W - left} y1={top + gy * i} y2={top + gy * i} stroke="#B9BAC3" strokeWidth={2} />
      ))}
      {Array.from({ length: strings }, (_, i) => (
        <line key={i} x1={left + gx * i} x2={left + gx * i} y1={top} y2={top + gy * rows} stroke="#55555F" strokeWidth={strings === 6 ? 3 - (lefty ? 5 - i : i) * 0.35 : 2} />
      ))}
      {start === 1 ? (
        <rect x={left - 2} y={top - 6} width={W - left * 2 + 4} height={8} rx={2} fill="#17171B" />
      ) : (
        <text x={left - 16} y={y(start)} dy=".35em" textAnchor="end" fontSize={15} fontWeight={800} fill="#17171B">{start}</text>
      )}
      {barres.map((b) => {
        const a = x(b.minString), c = x(b.maxString);
        return (
          <g key={`${b.fret}-${b.finger}`}>
            <rect x={Math.min(a, c) - 12} y={y(b.fret) - 12} width={Math.abs(a - c) + 24} height={24} rx={12} fill="#07766D" />
            <text x={(a + c) / 2} y={y(b.fret)} dy=".35em" textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">{b.finger}</text>
          </g>
        );
      })}
      {real.map((f, i) => {
        if (f.type === "none") return null;
        const cx = x(f.string);
        if (f.type === "open") return <circle key={i} cx={cx} cy={17} r={6} fill="none" stroke="#17171B" strokeWidth={2.2} />;
        if (f.type === "muted") return <path key={i} d={`M${cx - 5} 12l10 10M${cx + 5} 12l-10 10`} stroke="#C0261B" strokeWidth={2.4} strokeLinecap="round" />;
        if (inBarre(f)) return null;
        return (
          <g key={i}>
            <circle cx={cx} cy={y(f.fret)} r={13} fill="#07766D" />
            {f.finger && <text x={cx} y={y(f.fret)} dy=".35em" textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">{f.finger}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export function ChordBox({ instrument, voicing, title, lefty = false, compact = false }: { instrument: InstrumentId; voicing: Voicing; title: string; lefty?: boolean; compact?: boolean }) {
  if (voicing.kind === "piano") return <PianoKeyboard pressedKeys={voicing.keys} title={title} />;
  return <FretBox v={voicing} strings={instrument === "ukulele" ? 4 : 6} title={title} lefty={lefty} compact={compact} />;
}

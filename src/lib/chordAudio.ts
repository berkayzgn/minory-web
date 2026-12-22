import type { InstrumentId } from "../data/chords/catalog";
import { NOTE_SEQUENCE } from "../data/chords/theory";
import type { Voicing } from "../data/chords/voicings";
import { playNotes, warmUp } from "./audio";

/** Boş teller, veri indeksine göre. Ukulelede 0 = 1. tel (La), gitarda 0 = kalın Mi */
const OPEN: Record<"guitar" | "ukulele", number[]> = {
  guitar: [40, 45, 50, 55, 59, 64],
  ukulele: [69, 64, 60, 67],
};

/** Basıştaki sesler, telden tele sırayla (MIDI) */
export function voicingMidis(instrument: InstrumentId, v: Voicing): number[] {
  if (v.kind === "piano") {
    const min = Math.min(...v.keys.map((k) => k.octave ?? 0));
    let prev = 0;
    return v.keys.map((k) => {
      const pc = NOTE_SEQUENCE.indexOf(k.note as (typeof NOTE_SEQUENCE)[number]);
      let m = 60 + pc + ((k.octave ?? min) - min) * 12;
      while (m <= prev) m += 12;
      prev = m;
      return m;
    });
  }
  const open = OPEN[instrument === "ukulele" ? "ukulele" : "guitar"];
  return [...v.fingering]
    .sort((a, b) => (instrument === "ukulele" ? b.string - a.string : a.string - b.string))
    .filter((f) => f.type === "open" || f.type === "played")
    .map((f) => open[f.string] + (f.type === "open" ? 0 : f.fret + v.fretOffset));
}

export function playVoicing(instrument: InstrumentId, v: Voicing, opts: { slow?: boolean } = {}) {
  const midis = voicingMidis(instrument, v);
  const step = opts.slow ? 0.45 : v.kind === "piano" ? 0 : 0.028;
  // Çok sesli akor taşmasın diye tek tek seslerin düzeyi nota sayısına göre iner
  const gain = opts.slow ? 0.9 : 1.6 / Math.sqrt(midis.length * 3);
  void playNotes(instrument, midis.map((midi, i) => ({ midi, at: i * step, gain })));
}

/** Basışın seslerini önceden hazırlar; düğmeye basınca beklemeden çalar */
export const warmVoicing = (instrument: InstrumentId, v: Voicing) => warmUp(instrument, voicingMidis(instrument, v));

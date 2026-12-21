import { findChord, type ChordEntry } from "../data/chords/catalog";
import { NOTE_SEQUENCE, rootSlug } from "../data/chords/theory";

type Step = [semitones: number, type: "major" | "minor" | "7"];
export interface Progression { numerals: string; chords: ChordEntry[] }

const MAJOR: [string, Step[]][] = [
  ["I – V – vi – IV", [[0, "major"], [7, "major"], [9, "minor"], [5, "major"]]],
  ["I – IV – V – I", [[0, "major"], [5, "major"], [7, "major"], [0, "major"]]],
  ["I – vi – ii – V", [[0, "major"], [9, "minor"], [2, "minor"], [7, "major"]]],
];
const MINOR: [string, Step[]][] = [
  ["i – VI – III – VII", [[0, "minor"], [8, "major"], [3, "major"], [10, "major"]]],
  ["i – iv – v – i", [[0, "minor"], [5, "minor"], [7, "minor"], [0, "minor"]]],
  ["i – VII – VI – V", [[0, "minor"], [10, "major"], [8, "major"], [7, "major"]]],
];
// Dominant akor bir dörtlü yukarıdaki tona çözülür
const DOMINANT: [string, Step[]][] = [
  ["V7 – I – IV – I", [[0, "7"], [5, "major"], [10, "major"], [5, "major"]]],
  ["V7 – I – vi – IV", [[0, "7"], [5, "major"], [2, "minor"], [10, "major"]]],
];

/** Akorla başlayan yürüyüşler; ilk adımda akorun kendisi kullanılır. */
export function progressionsFor(entry: ChordEntry): Progression[] {
  const iv = entry.type.intervals;
  const dominant = iv.includes(4) && iv.includes(10);
  const set = dominant ? DOMINANT : iv.includes(3) ? MINOR : MAJOR;
  const root = NOTE_SEQUENCE.indexOf(entry.root as (typeof NOTE_SEQUENCE)[number]);
  return set
    .map(([numerals, steps]) => ({
      numerals,
      chords: steps.map(([st, type]) => (st === 0 ? entry : findChord(entry.instrument, `${rootSlug(NOTE_SEQUENCE[(root + st) % 12])}-${type}`))).filter((c): c is ChordEntry => c !== null),
    }))
    .filter((p) => p.chords.length === 4);
}

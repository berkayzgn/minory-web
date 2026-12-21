const SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const CHORD = /^\(?[A-G][#b]?(?:maj|min|dim|aug|sus|add|m|M|\+|°|ø)?(?:\d|maj|sus|add|[#b]\d|\(|\)|\+|-)*(?:\/[A-G][#b]?)?\)?$/;
const SKIP = /^(?:\||-|–|%|x\d+|\/)+$/i;

const shift = (chord: string, n: number, flats: boolean) =>
  chord.replace(/(^\(?|\/)([A-G][#b]?)/g, (_, pre: string, r: string) => {
    const i = Math.max(SHARP.indexOf(r), FLAT.indexOf(r));
    const alias: Record<string, number> = { Cb: 11, Fb: 4, "E#": 5, "B#": 0 };
    const pc = i >= 0 ? i : alias[r];
    return pre + (flats ? FLAT : SHARP)[(((pc + n) % 12) + 12) % 12];
  });

/** Satırdaki her kelime akorsa akor satırıdır; sözler olduğu gibi kalır. */
export function isChordLine(line: string) {
  const w = line.trim().split(/\s+/).filter(Boolean);
  return w.length > 0 && w.some((x) => CHORD.test(x)) && w.every((x) => CHORD.test(x) || SKIP.test(x));
}

export function transpose(text: string, n: number, flats: boolean): { text: string; chords: boolean }[] {
  return text.split("\n").map((line) => {
    if (!isChordLine(line)) {
      return { text: line.replace(/\[([^\]]+)\]/g, (m, c: string) => (CHORD.test(c) ? `[${shift(c, n, flats)}]` : m)), chords: false };
    }
    // Akorun yeni adı uzarsa boşluktan düş ki sözlerle hizası bozulmasın
    let debt = 0;
    const out = line.replace(/(\S+)(\s*)/g, (_, w: string, sp: string) => {
      const c = CHORD.test(w) ? shift(w, n, flats) : w;
      debt += c.length - w.length;
      if (!sp) return c;
      const len = Math.max(1, sp.length - debt);
      debt -= sp.length - len;
      return c + " ".repeat(len);
    });
    return { text: out, chords: true };
  });
}

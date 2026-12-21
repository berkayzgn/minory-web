/**
 * Uygulamadan gelen basış verisindeki yanlışların düzeltmeleri.
 *
 * Her basışın çaldığı notalar akorun notalarıyla karşılaştırıldı; aşağıdaki
 * 16'sı yanlış ses veriyordu, C#m(add9) ise üçlüsünü (Mi) hiç çalmıyordu. Anahtar: enstrüman/slug/pozisyon (1'den başlar).
 * Teller şema sırasıyla (gitar E A D G B E, ukulele G C E A), perdeler gerçek
 * numarasıyla yazılır: "x" çalınmaz, "0" boş, "7:1" = 7. perde, 1. parmak.
 */
import type { ChordFinger } from "./types";

const FIXES: Record<string, string> = {
  "guitar/c-sus2/2": "x x 10:1 12:3 13:4 10:1",
  "guitar/c-7-sharp-9/1": "x 3:2 2:1 3:3 4:4 x",
  "guitar/c-sharp-madd9/1": "x 4:3 2:2 1:1 4:4 x",
  "guitar/d-add9/2": "x x 12:3 11:2 10:1 12:4",
  "guitar/d-7b5/1": "x x 0 1:1 1:1 2:2",
  "guitar/d-sharp-7-sharp-9/1": "x 6:2 5:1 6:3 7:4 x",
  "guitar/e-7/2": "x 7:1 9:3 7:1 9:4 7:1",
  "guitar/e-add9/1": "x x 2:2 1:1 0 2:3",
  "guitar/e-add9/2": "0 2:2 2:3 1:1 0 2:4",
  "guitar/e-9/2": "0 2:2 0 1:1 0 2:4",
  "guitar/e-dim7/1": "x x 2:1 3:3 2:2 3:4",
  "guitar/e-7b5/1": "0 x 2:1 3:2 3:3 4:4",
  "guitar/f-m7/3": "x 8:1 10:3 8:1 9:2 8:1",
  "guitar/f-9/1": "x x 3:2 2:1 4:4 3:3",
  "guitar/a-sharp-add9/1": "x x 8:3 7:2 6:1 8:4",
  "ukulele/f-sharp-maj7/1": "3:2 5:4 2:1 4:3",
  "ukulele/g-minor/1": "0 2:2 3:3 1:1",
};

export function correctedFingering(instrument: string, slug: string, position: number): { fingering: ChordFinger[]; chordFret: number } | null {
  const fix = FIXES[`${instrument}/${slug}/${position}`];
  if (!fix) return null;
  const cells = fix.split(" ");
  const fingering = cells.map((cell, i): ChordFinger => {
    // Ukulele verisinde 0. indeks 1. teldir (şemanın sağı)
    const string = instrument === "ukulele" ? cells.length - 1 - i : i;
    if (cell === "x") return { string, fret: 0, type: "muted" };
    if (cell === "0") return { string, fret: 0, type: "open" };
    const [fret, finger] = cell.split(":").map(Number);
    return { string, fret, finger, type: "played" };
  });
  const first = fingering.filter((f) => f.finger).reduce((a, b) => (b.finger! < a.finger! ? b : a));
  return { fingering, chordFret: first.fret };
}

export const CORRECTION_KEYS = Object.keys(FIXES);

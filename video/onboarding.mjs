/**
 * Uygulamanın açılış sahnelerini saydam, döngülü webp olarak üretir.
 *   node onboarding.mjs <çıktı klasörü> [ad...] [--kare=20,60]   (--kare: sadece kontrol kareleri, png)
 */
import { bundle } from "@remotion/bundler";
import { renderFrames, renderStill, selectComposition } from "@remotion/renderer";
import { mkdir, mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const frames = args.find((a) => a.startsWith("--kare="))?.slice(7).split(",").map(Number);
const [out, ...only] = args.filter((a) => !a.startsWith("--"));
if (!out) throw new Error("çıktı klasörü gerekli");
await mkdir(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });

/** Ağır hareketli sahneler: 15 kare/sn yetiyor, dosya yarıya iniyor */
const SLOW = new Set(["welcome", "recorder"]);

for (const name of ["welcome", "tuner", "metronome", "chords", "repertoire", "recorder"]) {
  if (only.length && !only.includes(name)) continue;
  const composition = await selectComposition({ serveUrl, id: `intro-${name}` });
  if (frames) {
    for (const frame of frames) await renderStill({ composition, serveUrl, frame, imageFormat: "png", output: path.join(out, `${name}-${frame}.png`) });
    continue;
  }
  const dir = await mkdtemp(path.join(tmpdir(), "intro-"));
  const files = [];
  await renderFrames({ composition, serveUrl, inputProps: {}, imageFormat: "png", scale: 5 / 6, concurrency: 2, outputDir: dir, onStart: () => {}, onFrameUpdate: () => {} });
  files.push(...(await readdir(dir)).filter((f) => f.endsWith(".png")).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).filter((_, i) => !SLOW.has(name) || i % 2 === 0));
  // sharp ile küçültme: join sonrası resize bütün kareleri tek resim sanıp ezer; boy Remotion'da verilir
  const info = await sharp(files.map((f) => path.resolve(dir, f)), { join: { animated: true } })
    .webp({ quality: 72, alphaQuality: 80, effort: 4, minSize: true, loop: 0, delay: files.map((_, i) => (SLOW.has(name) ? (i % 3 === 0 ? 66 : 67) : i % 3 === 0 ? 34 : 33)) })
    .toFile(path.join(out, `${name}.webp`));
  await rm(dir, { recursive: true });
  console.log("✓", name, `${Math.round(info.size / 1024)} KB`);
}

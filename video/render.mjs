/**
 * Sitedeki tüm videoları ve poster karelerini üretir → ../public/media
 *   npm run render            hepsi
 *   npm run render -- tuner   sadece adı eşleşenler
 */
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const out = path.resolve("../public/media");
await mkdir(out, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });

const JOBS = [
  { id: "tuner", scale: 2, poster: 150 },
  { id: "metronome", scale: 2, poster: 120 },
  { id: "metronome", name: "metronome-idle", props: { idle: true }, scale: 2, poster: 0, still: true },
  { id: "chords", scale: 2, poster: 40 },
  { id: "repertoire", scale: 2, poster: 60 },
  { id: "recorder", scale: 2, poster: 150 },
  { id: "tour", scale: 2, poster: 0 },
  { id: "reel", name: "reel-en", props: { locale: "en" }, scale: 1, poster: 260 },
  { id: "reel", name: "reel-tr", props: { locale: "tr" }, scale: 1, poster: 260 },
];

const only = process.argv.slice(2);
for (const job of JOBS) {
  const name = job.name ?? job.id;
  if (only.length && !only.some((o) => name.includes(o))) continue;
  const inputProps = job.props ?? {};
  const composition = await selectComposition({ serveUrl, id: job.id, inputProps, timeoutInMilliseconds: 15000, onBrowserLog: (l) => l.type === "error" && console.log(l.text) });
  if (!job.still) await renderMedia({
    composition, serveUrl, inputProps, codec: "h264", concurrency: 2, crf: 24, scale: job.scale, muted: true,
    x264Preset: "slow", outputLocation: path.join(out, `${name}.mp4`),
  });
  await renderStill({
    composition, serveUrl, inputProps, frame: job.poster, scale: job.scale,
    imageFormat: "webp", output: path.join(out, `${name}.webp`),
  });
  console.log("✓", name);
}

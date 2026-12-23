/** Mağaza görselleri: node magaza/uret.mjs <puppeteer'ın olduğu klasör> <çıktı klasörü> [tr|en] */
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const [, , PP, OUT, ONLY] = process.argv; const pp = createRequire(PP + "/x.js")("puppeteer-core");
const D = path.dirname(new URL(import.meta.url).pathname), b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(path.join(D, f)).toString("base64");
const C = { mor: "#6D1DE1", pembe: "#FF6AC1", sari: "#FFC907", turuncu: "#EE5A22", yesil: "#10CAB9", koyu: "#35008A" };
const SETS = {
  tr: [
    { bg: C.mor, h: ["*Tüm müzik*", "araçların", "tek uygulamada"], kind: "kiz", s: "home" },
    { bg: C.yesil, h: ["Akorları", "*gör ve dinle*"], sub: "Gitar, ukulele ve piyano", s: "akor", crop: 1 },
    { bg: C.pembe, h: ["Telefonunda", "*gitar çal*"], sub: "Piyano, ukulele ve bas da var", kind: "yatay", s: "gitar", s2: "piyano" },
    { bg: C.sari, h: ["Enstrümanını", "*akort et*"], sub: "Hızlı ve hassas tuner", s: "tuner" },
    { bg: C.turuncu, h: ["Ritmi", "*yakala*"], sub: "Her zaman doğru tempoda kal", s: "metro" },
    { bg: C.mor, h: ["Şarkılarını", "*yanında taşı*"], sub: "Sözler ve akorlar bir arada", s: "sarki" },
    { bg: C.yesil, h: ["Hiçbir melodiyi", "*kaybetme*"], sub: "Aklına geleni hemen kaydet", s: "kayit" },
  ],
  en: [
    { bg: C.mor, h: ["*All your music*", "tools in", "one app"], kind: "kiz", s: "home" },
    { bg: C.yesil, h: ["See and hear", "*every chord*"], sub: "Guitar, ukulele and piano", s: "akor", crop: 1 },
    { bg: C.pembe, h: ["Play guitar", "*on your phone*"], sub: "Piano, ukulele and bass too", kind: "yatay", s: "gitar", s2: "piyano" },
    { bg: C.sari, h: ["Tune your", "*instrument*"], sub: "Fast and accurate tuner", s: "tuner" },
    { bg: C.turuncu, h: ["Keep", "*perfect time*"], sub: "Stay locked in the beat", s: "metro" },
    { bg: C.mor, h: ["Take your", "*songs with you*"], sub: "Lyrics and chords together", s: "sarki" },
    { bg: C.yesil, h: ["Never lose", "*a melody*"], sub: "Record ideas on the spot", s: "kayit" },
  ],
};
const SIZES = { iphone: [1320, 2868], play: [1080, 1920] };
// `kapat`: akor ekranının altındaki deneme reklamının yeri boş bırakılır
const phone = (img, w, style, kapat) => `<div class="p" style="width:${w}px;height:${(w * 2622) / 1206}px;border-radius:${w * 0.145}px;${style}"><i style="inset:${-w * 0.026}px;border-radius:${w * 0.17}px"></i><img src="${img}" style="border-radius:${w * 0.145}px">${kapat ? `<u style="position:absolute;left:0;right:0;top:80.5%;height:12%;background:#F8F9FA"></u>` : ""}<b style="top:${w * 0.03}px;width:${w * 0.31}px;height:${w * 0.09}px;border-radius:${w}px"></b></div>`;
const b = await pp.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const page = await b.newPage();
for (const [l, set] of Object.entries(SETS)) {
  if (ONLY && ONLY !== l) continue;
  for (const [size, [W, H]] of Object.entries(SIZES)) {
    const u = Math.min(W / 1320, H / 2700), dir = path.join(OUT, l, size); fs.mkdirSync(dir, { recursive: true });
    await page.setViewport({ width: W, height: H });
    for (const [i, x] of set.entries()) {
      const long = Math.max(...x.h.map((v) => v.replace(/\*/g, "").length)), fs1 = Math.min(178 * u, (W * 0.92) / (long * 0.6));
      const top = 118 * u, head = x.h.length * fs1 * 1.12 + (x.sub ? 105 * u : 0), y = top + head + 70 * u;
      const scr = (n) => b64(`ekran/${l}-${n}.png`, "image/png"), w = 1010 * u;
      let art = "";
      if (x.kind === "kiz") art = phone(scr("home"), w * 0.93, `left:${W - w * 0.93 - 40 * u}px;top:${y + 20 * u}px;transform:rotate(5deg)`) + `<img class="kiz" src="${b64("kiz.png", "image/png")}" style="height:${(H - y) * 0.74}px">`;
      else if (x.kind === "yatay") {
        const pw = Math.min(W * 0.62, (H - y) / 2.35), len = (pw * 2622) / 1206, row = (n, cy, left) => phone(scr(n), pw, `left:${left}px;top:${cy - len / 2}px;transform:rotate(-90deg)`);
        art = row(x.s, y + pw * 0.58, len / 2 - pw / 2 - len * 0.095) + row(x.s2, y + pw * 1.76, W * 0.95 - len / 2 - pw / 2);
      } else art = phone(scr(x.s), w, `left:${(W - w) / 2}px;top:${y + 24 * u}px`, x.crop);
      const lines = x.h.map((v) => `<div>${v.replace(/\*(.+)\*/, "<em>$1</em>")}</div>`).join("");
      await page.setContent(`<style>@font-face{font-family:P;font-weight:700;src:url(${b64("Poppins-Bold.ttf", "font/ttf")})}@font-face{font-family:P;font-weight:600;src:url(${b64("Poppins-SemiBold.ttf", "font/ttf")})}
*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${x.bg};font-family:P;color:#fff;text-align:center}
h1{position:absolute;top:${top}px;width:100%;font-size:${fs1}px;line-height:1.12;font-weight:700;letter-spacing:-.02em}em{font-style:normal;color:#0b0b0d}h1 p{font-size:${68 * u}px;font-weight:600;letter-spacing:0;margin-top:${22 * u}px;line-height:1.2}
.p{position:absolute}.p i{position:absolute;background:#0b0b0d;box-shadow:0 ${40 * u}px ${90 * u}px rgba(0,0,0,.28),inset 0 0 0 ${5 * u}px #55555c}.p img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.p b{position:absolute;left:50%;transform:translateX(-50%);background:#000}.kiz{position:absolute;left:0;bottom:0}</style><h1>${lines}${x.sub ? `<p>${x.sub}</p>` : ""}</h1>${art}`);
      await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((m) => m.decode())]));
      const wide = await page.evaluate(() => Math.max(...[...document.querySelectorAll("h1 div,h1 p")].map((d) => { const r = document.createRange(); r.selectNodeContents(d); return r.getBoundingClientRect().width; })));
      if (wide > W * 0.96) console.log("GENİŞ", l, size, i + 1, wide / W);
      await page.screenshot({ path: path.join(dir, `${i + 1}.png`) });
    }
  }
}
// iPad 13" (2064×2752)
for (const [l, set] of Object.entries(SETS)) {
  if (ONLY && ONLY !== l) continue;
  const W = 2064, H = 2752, dir = path.join(OUT, l, "ipad"); fs.mkdirSync(dir, { recursive: true });
  await page.setViewport({ width: W, height: H });
  for (const [i, x] of set.filter((v) => fs.existsSync(path.join(D, `ekran/ipad-${l}-${v.s}.png`))).entries()) {
    const file = fs.readFileSync(path.join(D, `ekran/ipad-${l}-${x.s}.png`)), iw = file.readUInt32BE(16), ih = file.readUInt32BE(20), wide = iw > ih;
    const w = wide ? 1900 : 1540, h = (w * ih) / iw, h1 = x.kind === "kiz" ? [x.h[0], x.h.slice(1).join(" ")] : x.h, y = x.sub ? 640 : 520;
    await page.setContent(`<style>@font-face{font-family:P;font-weight:700;src:url(${b64("Poppins-Bold.ttf", "font/ttf")})}@font-face{font-family:P;font-weight:600;src:url(${b64("Poppins-SemiBold.ttf", "font/ttf")})}*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${x.bg};font-family:P;color:#fff;text-align:center}h1{position:absolute;top:110px;width:100%;font-size:${Math.min(180, (W * 0.92) / (Math.max(...h1.map((v) => v.length)) * 0.62))}px;white-space:nowrap;line-height:1.1;letter-spacing:-.02em}em{font-style:normal;color:#0b0b0d}h1 p{font-size:76px;font-weight:600;letter-spacing:0;margin-top:20px}.t{position:absolute;left:${(W - w) / 2 + (x.kind === "kiz" ? 170 : 0)}px;top:${wide ? y + (H - y - h) / 2 - 60 : y + 60}px;width:${w}px;height:${h}px;border-radius:52px;background:#0b0b0d;box-shadow:0 0 0 38px #0b0b0d,0 50px 110px 30px rgba(0,0,0,.25)}.t img{width:100%;height:100%;border-radius:52px;display:block}.kiz{position:absolute;left:0;bottom:0;height:1500px}</style><h1>${h1.map((v) => `<div>${v.replace("Telefonunda", "Tabletinde").replace("phone", "iPad").replace(/\*(.+)\*/, "<em>$1</em>")}</div>`).join("")}${x.sub ? `<p>${x.sub}</p>` : ""}</h1><div class="t"><img src="data:image/png;base64,${file.toString("base64")}">${x.crop ? `<u style="position:absolute;left:0;right:0;top:86%;height:12%;background:#F8F9FA"></u>` : ""}</div>${x.kind === "kiz" ? `<img class="kiz" src="${b64("kiz.png", "image/png")}">` : ""}`);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((m) => m.decode())]));
    await page.screenshot({ path: path.join(dir, `${i + 1}.png`) });
  }
}
// Google Play kapağı (1024×500)
const KAPAK = { tr: ["Tüm müzik", "araçların *tek*", "*uygulamada*"], en: ["All your", "music tools", "*in one app*"] };
for (const l of Object.keys(KAPAK)) {
  if (ONLY && ONLY !== l) continue;
  await page.setViewport({ width: 1024, height: 500 });
  const f = (n, st) => phone(b64(`ekran/${l}-${n}.png`, "image/png"), 214, st, n === "akor");
  await page.setContent(`<style>@font-face{font-family:P;font-weight:700;src:url(${b64("Poppins-Bold.ttf", "font/ttf")})}*{margin:0;box-sizing:border-box}body{width:1024px;height:500px;overflow:hidden;position:relative;background:${C.mor};font-family:P;color:#fff}h1{position:absolute;left:56px;top:0;height:500px;display:flex;flex-direction:column;justify-content:center;font-size:56px;line-height:1.14;letter-spacing:-.02em}em{font-style:normal;color:#0b0b0d}.p{position:absolute}.p i{position:absolute;background:#0b0b0d;box-shadow:0 14px 30px rgba(0,0,0,.28)}.p img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.p b{position:absolute;left:50%;transform:translateX(-50%);background:#000}</style><h1>${KAPAK[l].map((v) => `<div>${v.replace(/\*(.+?)\*/g, "<em>$1</em>")}</div>`).join("")}</h1>${f("akor", "left:790px;top:96px;transform:rotate(8deg)")}${f("home", "left:560px;top:48px;transform:rotate(-4deg)")}`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((m) => m.decode())]));
  await page.screenshot({ path: path.join(OUT, l, "play-kapak.png") });
}
process.exit(0);

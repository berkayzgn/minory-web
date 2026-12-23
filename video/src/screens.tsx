/** Uygulama ekranlarının hareketli karşılıkları. Tüm döngüler ilk kareye kapanır. */
import type { CSSProperties, ReactNode } from "react";
import { interpolate, spring, useCurrentFrame, Easing } from "remotion";
import { GuitarNeck } from "../../src/components/chords/GuitarNeck";
import { generateGuitarChord } from "../../src/data/chords/guitarChords";

const V = "#6C1FDE", INK = "#17171b", GREEN = "#4ADE80", RED = "#FF453A";
const font = "Inter, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const P: Record<string, string> = {
  tuner: "M4 10v4M8 7v10M12 3v18M16 7v10M20 10v4",
  metronome: "M9 2h6M12 14V9M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16",
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  repertoire: "M7 3h14v14H7zM3 7v14h14M12 13V7l4-1v5",
  chords: "M3 6h12M3 11h12M3 16h7M18 16V7h3M18 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  back: "M20 12H4M11 5l-7 7 7 7",
  share: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M8.6 10.5l6.8-4M8.6 13.5l6.8 4",
};
const I = ({ n, s = 24, c = INK, w = 2 }: { n: string; s?: number; c?: string; w?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={P[n]} /></svg>
);

const TR: Record<string, string> = { Metronome: "Metronom", Home: "Ana Sayfa", Repertoire: "Repertuvar", Chords: "Akorlar" };
const Shell = ({ title, tab, tr, children }: { title?: string; tab?: string; tr?: boolean; children: ReactNode }) => {
  const f = useCurrentFrame();
  void f;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F8F9FA", fontFamily: font, color: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 17, left: 40, fontSize: 16, fontWeight: 600 }}>9:41</div>
      <div style={{ position: "absolute", top: 21, right: 34, display: "flex", gap: 3, alignItems: "flex-end" }}>
        {[5, 7, 9, 11].map((h) => <i key={h} style={{ width: 3, height: h, borderRadius: 1, background: INK }} />)}
        <i style={{ width: 24, height: 12, borderRadius: 4, background: INK, marginLeft: 5 }} />
      </div>
      {title && <div style={{ position: "absolute", top: 68, width: "100%", textAlign: "center", fontSize: 22, fontWeight: 700 }}>{title}</div>}
      {children}
      {tab && (
        <div style={{ position: "absolute", left: 20, right: 20, bottom: 22, height: 62, borderRadius: 31, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.09)", display: "flex", padding: 4 }}>
          {[["tuner", "Tuner"], ["metronome", "Metronome"], ["home", "Home"], ["repertoire", "Repertoire"], ["chords", "Chords"]].map(([k, l]) => (
            <div key={k} style={{ flex: 1, borderRadius: 28, background: k === tab ? "#E8E8EA" : "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, fontSize: 10, fontWeight: 600 }}>
              <I n={k} s={21} />{(tr && TR[l]) || l}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------------- Tuner ---------------- */
const STR = [
  { n: "E", s: "Mi", hz: 82.41, a: "D#", b: "F", from: -34 },
  { n: "A", s: "La", hz: 110, a: "G#", b: "A#", from: 28 },
  { n: "D", s: "Re", hz: 146.83, a: "C#", b: "D#", from: -22 },
  { n: "G", s: "Sol", hz: 196, a: "F#", b: "G#", from: 36 },
  { n: "B", s: "Si", hz: 246.94, a: "A#", b: "C", from: -30 },
  { n: "E", s: "Mi", hz: 329.63, a: "D#", b: "F", from: 24 },
];
/** `tr`: mağaza görselleri için Türkçe yazılar */
export const Tuner = ({ tr = false }: { tr?: boolean }) => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 60) % 6, t = f % 60, s = STR[k];
  const settle = interpolate(t, [6, 34], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cents = s.from * (1 - settle) + Math.sin(f * 0.7) * 1.2 * (1 - settle * 0.7);
  const ok = Math.abs(cents) < 4;
  const col = ok ? GREEN : cents < 0 ? "#F59E0B" : RED;
  const pos = cents / 5;
  const hz = s.hz * Math.pow(2, cents / 1200);
  const pop = ok ? 1 + 0.12 * Math.sin(Math.min(1, (t - 30) / 12) * Math.PI) * (t > 30 && t < 42 ? 1 : 0) : 1;
  return (
    <Shell title="Tuner" tab="tuner" tr={tr}>
      <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <span style={{ background: "#EEE6FC", border: "1px solid #D7C4F7", color: V, borderRadius: 20, padding: "6px 16px", fontSize: 13, fontWeight: 600 }}>{tr ? "Gitar · Standart" : "Guitar · Standard"}</span>
      </div>
      <div style={{ position: "absolute", top: 236, width: "100%", textAlign: "center", fontSize: 30, fontWeight: 800, letterSpacing: 1, color: col }}>{ok ? "OK!" : cents < 0 ? "Too low" : "Too high"}</div>
      <div style={{ position: "absolute", top: 306, left: 24, right: 24, height: 160 }}>
        {Array.from({ length: 21 }, (_, i) => {
          const d = Math.abs(i - 10 - pos);
          const on = Math.max(0, 1 - d / 2.2);
          return <i key={i} style={{ position: "absolute", left: `${(i / 20) * 97}%`, top: i === 10 ? 0 : 42, width: 8, height: i === 10 ? 160 : 76, borderRadius: 4, background: i === 10 ? (ok ? GREEN : "#D9DBE0") : "#E9EBEE" }}><b style={{ position: "absolute", inset: 0, borderRadius: 4, background: col, opacity: on }} /></i>;
        })}
      </div>
      <div style={{ position: "absolute", top: 490, left: 44, right: 44, display: "flex", justifyContent: "space-between", color: "#9a9aa2", fontSize: 18, fontWeight: 600 }}><span>{s.a}</span><span>{s.b}</span></div>
      <div style={{ position: "absolute", top: 512, left: 148, width: 94, height: 100, borderRadius: 20, background: col, color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
        <span style={{ fontSize: 46, fontWeight: 800, lineHeight: 1 }}>{s.n}</span><span style={{ fontSize: 14, marginTop: 4 }}>{s.s}</span>
      </div>
      <div style={{ position: "absolute", top: 640, left: 60, right: 60, display: "flex", justifyContent: "space-between" }}>
        {STR.map((x, i) => {
          const done = i < k || (i === k && ok);
          return <span key={i} style={{ width: 36, height: 36, borderRadius: 18, display: "grid", placeItems: "center", fontSize: 15, fontWeight: 700, background: done ? GREEN : i === k ? "#EEE6FC" : "#EDEEF1", color: done ? "#fff" : i === k ? V : "#8b8b94" }}>{x.n}</span>;
        })}
      </div>
      <div style={{ position: "absolute", top: 696, width: "100%", textAlign: "center", color: "#6b6b74", fontSize: 19, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{hz.toFixed(1)} Hz</div>
    </Shell>
  );
};

/* ---------------- Metronome: 120 BPM = 15 kare/vuruş ---------------- */
/** `idle`: durmuş hâli, metronom sayfasındaki sabit görsel için */
export const Metronome = ({ idle = false }: { idle?: boolean }) => {
  const f = useCurrentFrame();
  const beat = idle ? -1 : Math.floor(f / 15) % 4, ph = (f % 15) / 15;
  const hit = idle ? 0 : Math.pow(1 - ph, 2.5);
  const N = 72, lit = Math.round(N * 0.42);
  return (
    <Shell title="Metronome" tab="metronome">
      <div style={{ position: "absolute", top: 270 - 150, left: 45, width: 300, height: 300, borderRadius: 150, background: V, opacity: 0.16 * hit * (beat === 0 ? 1.6 : 1), transform: `scale(${1 + ph * 0.22})` }} />
      <svg style={{ position: "absolute", top: 110, left: 35 }} width="320" height="320" viewBox="-160 -160 320 320">
        <circle r="128" fill="#fff" />
        {Array.from({ length: N }, (_, i) => {
          const a = ((135 + (i / (N - 1)) * 270) * Math.PI) / 180;
          return <line key={i} x1={Math.cos(a) * 137} y1={Math.sin(a) * 137} x2={Math.cos(a) * 155} y2={Math.sin(a) * 155} stroke={i < lit ? V : "#DFE0E4"} strokeWidth="4.5" strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: "absolute", top: 196, width: "100%", textAlign: "center", fontSize: 98, fontWeight: 600, letterSpacing: -4, transform: `scale(${1 + hit * 0.035})` }}>120</div>
      <div style={{ position: "absolute", top: 322, width: "100%", textAlign: "center", color: "#6b6b74", fontWeight: 600, fontSize: 19 }}>Allegro</div>
      {[["−", 116], ["+", 218]].map(([c, x]) => <div key={c} style={{ position: "absolute", top: 446, left: Number(x), width: 58, height: 58, borderRadius: 29, background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,.07)", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 400 }}>{c}</div>)}
      <div style={{ position: "absolute", top: 524, width: "100%", display: "flex", justifyContent: "center", gap: 12 }}>
        {[0, 1, 2, 3].map((i) => <i key={i} style={{ width: 22, height: 22, borderRadius: 11, background: i === beat ? V : "#CFD0D6", transform: `scale(${i === beat ? 1 + hit * 0.45 : 1})` }} />)}
      </div>
      <div style={{ position: "absolute", top: 564, left: 24, right: 24, height: 42, borderRadius: 21, background: "#EDEEF1", display: "flex", alignItems: "center", justifyContent: "space-around", fontSize: 15, color: "#6b6b74" }}>
        {["2/4", "3/4", "4/4", "5/4", "7/4"].map((x) => <span key={x} style={x === "4/4" ? { background: "#DCCBFF", color: V, fontWeight: 700, padding: "8px 14px", borderRadius: 18 } : {}}>{x}</span>)}
      </div>
      <div style={{ position: "absolute", top: 628, left: 141, width: 108, height: 108, borderRadius: 54, background: V, display: "flex", gap: 10, alignItems: "center", justifyContent: "center", transform: `scale(${1 + hit * 0.05})` }}>
        {idle
          ? <svg width="46" height="46" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
          : <><i style={{ width: 11, height: 38, background: "#fff", borderRadius: 3 }} /><i style={{ width: 11, height: 38, background: "#fff", borderRadius: 3 }} /></>}
      </div>
    </Shell>
  );
};

/* ---------------- Chords ---------------- */
const SEQ = [["D", "minor"], ["G", "major"], ["C", "major"], ["A", "minor"]] as const;
const ROOTS = ["C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A"];
const TYPES = ["major", "minor", "5", "7", "maj7", "m7"];
const Chip = ({ on, children, style }: { on: boolean; children: ReactNode; style?: CSSProperties }) => <span style={{ flex: "none", padding: "12px 0", width: 62, textAlign: "center", borderRadius: 13, fontSize: 14, fontWeight: 600, background: on ? V : "#ECEDEF", color: on ? "#fff" : INK, ...style }}>{children}</span>;
export const Chords = () => {
  const f = useCurrentFrame(), fps = 30;
  const k = Math.floor(f / 70) % 4, t = f % 70;
  const [r, ty] = SEQ[k];
  const off = (i: number) => Math.max(0, ROOTS.findIndex((x) => x === SEQ[i][0]) * 72 - 130);
  const sc = interpolate(t, [0, 14], [off((k + 3) % 4), off(k)], { ...clamp, easing: Easing.out(Easing.cubic) });
  const p = generateGuitarChord(r, ty).positions[0];
  const e = spring({ frame: t, fps, config: { damping: 15 } });
  const strum = interpolate(t, [22, 34], [0, 1], clamp);
  return (
    <Shell title="Chords" tab="chords">
      <div style={{ position: "absolute", top: 126, left: 16, display: "flex", gap: 10, transform: `translateX(${-sc}px)` }}>{ROOTS.map((x) => <Chip key={x} on={x === r}>{x}</Chip>)}</div>
      <div style={{ position: "absolute", top: 190, left: 16, display: "flex", gap: 10 }}>{TYPES.map((x) => <Chip key={x} on={x === ty} style={{ width: 72 }}>{x}</Chip>)}</div>
      <div style={{ position: "absolute", top: 268, width: "100%", textAlign: "center", fontSize: 30, fontWeight: 700 }}>{r} {ty}</div>
      <div style={{ position: "absolute", top: 326, left: 30, right: 30, borderRadius: 26, background: "#fff", border: "1px solid #E4E5E9", padding: "34px 14px 22px", transform: `scale(${0.94 + e * 0.06})`, opacity: Math.min(1, 0.3 + e) }}>
        <GuitarNeck fingers={p.fingering} baseFret={p.baseFret} chordFret={p.chordFret} title="" />
        <div style={{ position: "absolute", left: 40, right: 40, top: 60 + strum * 170, height: 3, borderRadius: 2, background: V, opacity: strum > 0 && strum < 1 ? 0.55 : 0 }} />
      </div>
      <div style={{ position: "absolute", top: 660, width: "100%", display: "flex", justifyContent: "center", gap: 10 }}>{[0, 1, 2].map((i) => <i key={i} style={{ width: 10, height: 10, borderRadius: 5, background: i ? "#C6C7CD" : V }} />)}</div>
    </Shell>
  );
};

/* ---------------- Repertoire ---------------- */
const SONG: [string, string][] = [
  ["Am        F", "Streetlights humming an old tune"],
  ["C         G", "Six strings under a paper moon"],
  ["Am        F", "I count to four and start again"],
  ["C         G", "Every wrong note is a friend"],
  ["F         C", "So play it slow, play it low"],
  ["G         Am", "Let the last chord ring and go"],
  ["F         C", "Play it slow, play it low"],
  ["G         Am", "There is nowhere else to go"],
  ["Am        F", "Coffee rings on the second page"],
  ["C         G", "Kitchen floor is a decent stage"],
];
const UP: Record<string, string> = { Am: "Bm", F: "G", C: "D", G: "A" };
export const Repertoire = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [30, 235, 262, 292], [0, 250, 250, 0], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const up = f > 110 && f < 262;
  const flash = Math.max(0, 1 - Math.abs(f - 114) / 12);
  const line = Math.min(9, Math.floor(interpolate(f, [30, 235], [0, 7], clamp)));
  return (
    <Shell>
      <div style={{ position: "absolute", top: 196, left: 28, right: 20, transform: `translateY(${-y}px)` }}>
        {SONG.map(([c, l], i) => (
          <div key={i} style={{ marginBottom: 20, opacity: i === line ? 1 : 0.42 }}>
            <div style={{ whiteSpace: "pre", color: V, fontWeight: 800, fontSize: 19, transform: `scale(${1 + flash * 0.05})`, transformOrigin: "left" }}>{c.split(/(\s+)/).map((x) => (up && UP[x]) || x).join("")}</div>
            <div style={{ fontSize: 19, marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 176, background: "linear-gradient(#F8F9FA 88%, #F8F9FA00)" }}>
        <div style={{ position: "absolute", top: 17, left: 40, fontSize: 16, fontWeight: 600 }}>9:41</div>
        <div style={{ position: "absolute", top: 64, left: 26 }}><I n="back" /></div>
        <div style={{ position: "absolute", top: 64, right: 26 }}><I n="share" /></div>
        <div style={{ position: "absolute", top: 66, width: "100%", display: "flex", gap: 5, justifyContent: "center" }}><i style={{ width: 6, height: 20, background: V, borderRadius: 2 }} /><i style={{ width: 6, height: 20, background: V, borderRadius: 2 }} /></div>
        <div style={{ position: "absolute", top: 104, width: "100%", textAlign: "center", fontSize: 24, fontWeight: 700 }}>Paper Moon</div>
        <div style={{ position: "absolute", top: 136, width: "100%", textAlign: "center", fontSize: 14, color: "#6b6b74" }}>84 BPM</div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 130, background: "linear-gradient(#F8F9FA00, #F8F9FA 45%)" }} />
      <div style={{ position: "absolute", bottom: 34, left: 85, width: 220, height: 56, borderRadius: 28, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.12)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", fontSize: 26, color: INK }}>
        <span>−</span><span style={{ fontSize: 15, fontWeight: 700, color: V }}>Key {up ? "+2" : "0"}</span><span style={{ transform: `scale(${1 + flash * 0.4})`, color: flash > 0.1 ? V : INK }}>+</span>
      </div>
    </Shell>
  );
};

/* ---------------- Recorder ---------------- */
export const Recorder = () => {
  const f = useCurrentFrame();
  const rec = f > 20 && f < 250, t = Math.max(0, Math.min(230, f - 20));
  const show = f < 250 ? t : 0;
  const amp = (i: number) => (0.18 + 0.82 * Math.abs(Math.sin(i * 0.37) * Math.sin(i * 0.113 + 1))) * (0.75 + 0.25 * Math.sin(i * 2.3));
  const s = show / 30, mm = `00:${String(Math.floor(s)).padStart(2, "0")}.${String(Math.floor((s % 1) * 100)).padStart(2, "0")}`;
  const pulse = (f % 30) / 30;
  return (
    <Shell title="Recorder">
      <div style={{ position: "absolute", top: 66, left: 24 }}><I n="back" /></div>
      <div style={{ position: "absolute", top: 120, left: 18, right: 18, height: 224, borderRadius: 30, background: "#fff", border: "1px solid #E8E9EC", overflow: "hidden" }}>
        {Array.from({ length: 60 }, (_, j) => {
          const i = j + Math.floor(show / 2) - 26, x = 177 + (i - show / 2) * 6.6;
          const live = i >= 0 && i <= show / 2;
          const h = live ? 10 + amp(i) * 130 : 7;
          return <i key={j} style={{ position: "absolute", left: x, top: 106 - h / 2, width: 3.6, height: h, borderRadius: 2, background: live ? V : "#D9DBE0" }} />;
        })}
        <i style={{ position: "absolute", left: 177, top: 22, width: 2.5, height: 166, background: RED }} />
        {[17, 183].map((y) => <i key={y} style={{ position: "absolute", left: 173, top: y, width: 10, height: 10, borderRadius: 5, background: RED }} />)}
      </div>
      <div style={{ position: "absolute", top: 366, width: "100%", textAlign: "center", fontSize: 46, fontWeight: 500, fontVariantNumeric: "tabular-nums", letterSpacing: -1 }}>{mm}</div>
      {rec && <i style={{ position: "absolute", top: 438, left: 143, width: 104, height: 104, borderRadius: 52, background: RED, opacity: 0.3 * (1 - pulse), transform: `scale(${1 + pulse * 0.5})` }} />}
      <div style={{ position: "absolute", top: 438, left: 143, width: 104, height: 104, borderRadius: 52, background: rec ? RED : V, display: "grid", placeItems: "center" }}>
        {rec ? <i style={{ width: 34, height: 34, borderRadius: 8, background: "#fff" }} /> : <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4" /></svg>}
      </div>
      <div style={{ position: "absolute", top: 572, width: "100%", textAlign: "center", fontSize: 15, fontWeight: 700 }}>Recent Recordings</div>
      {[["Chorus, take 3", "00:42"], ["Slow blues in A", "02:10"], ["Riff idea", "00:18"]].map(([a, b], i) => (
        <div key={a} style={{ position: "absolute", top: 602 + i * 74, left: 18, right: 18, height: 64, borderRadius: 18, background: "#fff", display: "flex", alignItems: "center", padding: "0 16px", gap: 14, fontSize: 15, fontWeight: 600 }}>
          <span style={{ width: 38, height: 38, borderRadius: 19, background: "#EEE6FC", display: "grid", placeItems: "center" }}><svg width="14" height="14" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill={V} /></svg></span>
          <span style={{ flex: 1 }}>{a}</span><span style={{ color: "#6b6b74", fontWeight: 500 }}>{b}</span>
        </div>
      ))}
    </Shell>
  );
};

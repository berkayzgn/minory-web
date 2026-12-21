import { AbsoluteFill, Easing, Freeze, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Chords, Metronome, Recorder, Repertoire, Tuner } from "./screens";

// Zamanlama 30 kare/sn üzerinden yazılı; film 60 kare/sn çıkar (hızlı geçişler akıcı olsun)
const fps = 30;
export const REEL_SMOOTH = 2;
const INTRO = 72, S = 84, OUT = 100;
export const REEL_FRAMES = (INTRO + S * 5 + OUT) * REEL_SMOOTH;
const display = "Gabarito, 'SF Pro Rounded', -apple-system, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SCENES = [
  { C: Tuner, bg: "#35008A", fg: "#fff", en: ["Tune", "every string."], tr: ["Her teli", "akort et."] },
  { C: Metronome, bg: "#FEC802", fg: "#17171b", en: ["Lock in", "the tempo."], tr: ["Tempoya", "kilitlen."] },
  { C: Chords, bg: "#10CAB9", fg: "#17171b", en: ["Find", "the chord."], tr: ["Akoru", "bul."] },
  { C: Repertoire, bg: "#FE6ABF", fg: "#17171b", en: ["Play", "the song."], tr: ["Şarkıyı", "çal."] },
  { C: Recorder, bg: "#17171b", fg: "#fff", en: ["Hear it", "back."], tr: ["Dön,", "dinle."] },
];
const CX = 1130, CY = 450;

const Rings = ({ color, f }: { color: string; f: number }) => (
  <>{[330, 520, 740].map((r, i) => <div key={r} style={{ position: "absolute", left: CX - r, top: CY - r, width: r * 2, height: r * 2, borderRadius: "50%", background: color, opacity: 0.07, transform: `scale(${1 + Math.sin(f / 15 * Math.PI - i * 0.7) * 0.025})` }} />)}</>
);

const Words = ({ lines, t, out }: { lines: string[]; t: number; out: number }) => {
  return (
    <div style={{ position: "absolute", left: 110, top: 0, height: 900, display: "flex", flexDirection: "column", justifyContent: "center", fontFamily: display, fontWeight: 800, fontSize: 142, lineHeight: 1.02, letterSpacing: -4 }}>
      {lines.map((l, i) => {
        const e = spring({ frame: t - 6 - i * 5, fps, config: { damping: 16, stiffness: 130 } });
        // Geldiği gibi yukarı doğru tamamen çıkar; yeni renk yazıya ulaşmadan biter
        const up = interpolate(t, [out - 9 + i * 2, out + 3 + i * 2], [0, 125], { ...clamp, easing: Easing.in(Easing.cubic) });
        return <div key={i} style={{ overflow: "hidden", padding: "0 10px 22px 0", marginBottom: -22 }}><div style={{ transform: `translateY(${(1 - e) * 120 - up}%)` }}>{l}</div></div>;
      })}
    </div>
  );
};

export const Reel = ({ locale }: { locale: "en" | "tr" }) => {
  const f = useCurrentFrame() / REEL_SMOOTH;
  const end = INTRO + S * 5;
  const phoneIn = spring({ frame: f - INTRO + 6, fps, config: { damping: 17 } });
  const phoneOut = interpolate(f, [end, end + 18], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const vin = spring({ frame: f - 4, fps, config: { damping: 18, stiffness: 70 } });
  const vout = interpolate(f, [INTRO - 14, INTRO + 4], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const back = spring({ frame: f - end - 8, fps, config: { damping: 18, stiffness: 80 } });
  const wipe = (at: number) => interpolate(f, [at, at + 20], [0, 1450], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#6C1FDE", overflow: "hidden" }}>
      <Rings color="#fff" f={f} />
      <Img src={staticFile("vinyl.webp")} style={{ position: "absolute", left: CX - 400, top: CY - 400, width: 800, borderRadius: "50%", transform: `translateX(${(1 - vin) * 1000}px) scale(${1 - vout * 0.6}) rotate(${f * 4 + (1 - vin) * 500}deg)`, opacity: 1 - vout }} />
      <div style={{ color: "#fff" }}><Words lines={locale === "tr" ? ["Eline", "çalgını al."] : ["Pick up your", "instrument."]} t={f} out={INTRO} /></div>
      {SCENES.map((s, i) => {
        const at = INTRO + i * S;
        if (f < at || f > at + S + 24) return null;
        return (
          <AbsoluteFill key={i} style={{ background: s.bg, color: s.fg, clipPath: `circle(${wipe(at)}px at ${CX}px ${CY}px)` }}>
            <Rings color="#fff" f={f} />
            <Words lines={s[locale]} t={f - at} out={S} />
          </AbsoluteFill>
        );
      })}
      {f >= end && (
        <AbsoluteFill style={{ background: "#6C1FDE", color: "#fff", clipPath: `circle(${wipe(end)}px at ${CX}px ${CY}px)` }}>
          <Rings color="#fff" f={f} />
          <Img src={staticFile("vinyl.webp")} style={{ position: "absolute", left: CX - 330, top: CY - 330, width: 660, borderRadius: "50%", transform: `scale(${back}) rotate(${f * 4}deg)` }} />
          <Words lines={["Minory", "Studio"]} t={f - end} out={999} />
          <div style={{ position: "absolute", left: 116, top: 640, fontFamily: display, fontSize: 38, fontWeight: 500, opacity: interpolate(f, [end + 24, end + 36], [0, 1], clamp) }}>{locale === "tr" ? "App Store ve Google Play'de" : "On the App Store and Google Play"}</div>
        </AbsoluteFill>
      )}
      {f >= INTRO - 6 && f < end + 20 && (
        <div style={{ position: "absolute", left: CX - 195, top: CY - 422, width: 390, height: 844, transform: `translateY(${(1 - phoneIn) * 900 + phoneOut * 950}px) rotate(${4 + Math.sin(f / 40) * 1.5}deg) scale(.96)` }}>
          <div style={{ position: "absolute", inset: -11, borderRadius: 66, background: "#0c0c0f", boxShadow: "0 50px 90px rgba(0,0,0,.35)" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 55, overflow: "hidden", background: "#F8F9FA" }}>
            {SCENES.map((s, i) => {
              const from = INTRO + i * S - (i === 0 ? 6 : 0);
              const to = INTRO + (i + 1) * S + (i === 4 ? 30 : 0);
              return f >= from && f < to && <Freeze key={i} frame={f - from}><s.C /></Freeze>;
            })}
            <div style={{ position: "absolute", top: 11, left: 133, width: 124, height: 35, borderRadius: 18, background: "#0c0c0f" }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

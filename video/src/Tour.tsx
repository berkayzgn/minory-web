/** Giriş telefonu: ana ekrandan başlar, karta dokunur gibi araçları gezer, ana ekrana döner. */
import { AbsoluteFill, Easing, Freeze, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Chords, Metronome, Recorder, Repertoire, Tuner } from "./screens";

const HOME = 70, S = 72, MOVE = 14, W = 390;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };

const Home = () => (
  <AbsoluteFill style={{ background: "#F8F9FA" }}>
    <Img src={staticFile("home.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", top: 17, left: 40, fontSize: 16, fontWeight: 600, fontFamily: "Inter, sans-serif", color: "#17171b" }}>9:41</div>
    <div style={{ position: "absolute", top: 21, right: 34, display: "flex", gap: 3, alignItems: "flex-end" }}>
      {[5, 7, 9, 11].map((h) => <i key={h} style={{ width: 3, height: h, borderRadius: 1, background: "#17171b" }} />)}
      <i style={{ width: 24, height: 12, borderRadius: 4, background: "#17171b", marginLeft: 5 }} />
    </div>
  </AbsoluteFill>
);

const STOPS = [Tuner, Metronome, Chords, Repertoire, Recorder];
export const TOUR_FRAMES = HOME + S * STOPS.length;

export const Tour = () => {
  const f = useCurrentFrame();
  const starts = [0, ...STOPS.map((_, i) => HOME + i * S), TOUR_FRAMES];
  // Son ekran çıkarken ana ekran gelir; döngü ilk kareye kapanır
  const screens = [Home, ...STOPS, Home];
  return (
    <AbsoluteFill style={{ background: "#F8F9FA", overflow: "hidden" }}>
      {screens.map((C, i) => {
        const at = starts[i], next = starts[i + 1] ?? Infinity;
        if (f < at - MOVE || f >= next) return null;
        const enter = i === 0 ? 1 : interpolate(f, [at - MOVE, at], [0, 1], ease);
        const leave = i === screens.length - 1 ? 0 : interpolate(f, [next - MOVE, next], [0, 1], ease);
        return (
          <AbsoluteFill key={i} style={{ transform: `translateX(${(1 - enter) * W - leave * W * 0.3}px)`, boxShadow: enter < 1 ? "0 0 40px rgba(0,0,0,.18)" : "none" }}>
            <Freeze frame={Math.max(0, f - at + MOVE)}><C /></Freeze>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

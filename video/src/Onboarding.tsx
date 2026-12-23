/**
 * Uygulamanın açılış tanıtımı (InTune/assets/onboarding). Zemin saydamdır; rengi uygulama verir.
 * Her sahne 4 sn'lik kapalı döngüdür: tüm hareketler kare 0 ile son karede aynı yerdedir.
 */
import type { ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const W = "#FFFFFF", INK = "#17171B", V = "#6C1FDE", Y = "#FEC802", T = "#10CAB9", P = "#FE6ABF";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const TAU = Math.PI * 2;

/** 0..1 döngü zamanı */
const useLoop = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return { f, n: durationInFrames, p: f / durationInFrames };
};
const wave = (p: number, times = 1, shift = 0) => Math.sin(TAU * (p * times + shift));

const Stage = ({ children }: { children: ReactNode }) => (
  <AbsoluteFill style={{ fontFamily: "Inter, sans-serif" }}>
    <svg viewBox="0 0 720 720" width="100%" height="100%">{children}</svg>
  </AbsoluteFill>
);

/** Merkezden yayılan ses halkaları */
const Rings = ({ p, c, x = 360, y = 360, from = 150, to = 345, w = 5, count = 3 }: { p: number; c: string; x?: number; y?: number; from?: number; to?: number; w?: number; count?: number }) => (
  <>
    {Array.from({ length: count }, (_, i) => {
      const q = (p * 2 + i / count) % 1;
      return <circle key={i} cx={x} cy={y} r={from + (to - from) * q} fill="none" stroke={c} strokeWidth={w} opacity={0.5 * (1 - q) * Math.min(1, q * 6)} />;
    })}
  </>
);

const Note = ({ x, y, s = 1, c, r = 0, double = false }: { x: number; y: number; s?: number; c: string; r?: number; double?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={c}>
    <ellipse cx={0} cy={0} rx={17} ry={12.5} transform="rotate(-22)" />
    <rect x={10.5} y={-74} width={6} height={72} rx={3} />
    {double ? (
      <>
        <ellipse cx={54} cy={-10} rx={17} ry={12.5} transform="rotate(-22 54 -10)" />
        <rect x={64.5} y={-84} width={6} height={72} rx={3} />
        <path d="M10.5 -74 L70.5 -86 V-68 L10.5 -56 Z" />
      </>
    ) : (
      <path d="M10.5 -74 C16 -58 38 -56 32 -30 C32 -44 22 -48 12 -50 Z" />
    )}
  </g>
);

/* ------------------------------------------------ Hoş geldin: gitarı uygulama çizer, burada halkalar ve notalar var */
export const Welcome = () => {
  const { p } = useLoop();
  const notes = [
    { x: 118, y: 250, c: V, d: 0, s: 1.15, double: true },
    { x: 560, y: 330, c: P, d: 0.35, s: 1.05, double: false },
    { x: 250, y: 150, c: T, d: 0.6, s: 0.95, double: false },
    { x: 590, y: 545, c: Y, d: 0.15, s: 1.2, double: true },
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <Rings p={p} c={V} y={370} from={232} to={350} />
        {notes.map((n, i) => (
          <Note key={i} x={n.x + 8 * wave(p, 1, n.d + 0.25)} y={n.y + 18 * wave(p, 1, n.d)} s={n.s} c={n.c} r={8 * wave(p, 1, n.d + 0.1)} double={n.double} />
        ))}
      </Stage>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------ Akort */
export const TunerScene = () => {
  const { f, n } = useLoop();
  // Pesten başlar, notayı bulur, bekler, geri döner
  const a = interpolate(f, [0, 14, 30, 44, 56, 66, 100, n], [-46, -46, 22, -11, 5, 0, 0, -46], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const ok = interpolate(f, [62, 72, 98, 106], [0, 1, 1, 0], { ...clamp, easing: ease });
  const amp = interpolate(f, [0, 14, 100, n], [6, 20, 9, 6], clamp);
  const cx = 360, cy = 430, R = 285;
  const at = (deg: number, r: number) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
  const pts = Array.from({ length: 121 }, (_, i) => {
    const u = i / 120;
    // Tam sayıda devir: döngü sıçramaz
    return `${60 + 600 * u},${640 + amp * Math.sin(Math.PI * u) * Math.sin(TAU * (u * 5 - (f / n) * 16))}`;
  }).join(" ");
  const [nx, ny] = at(a, 210);
  return (
    <Stage>
      {Array.from({ length: 41 }, (_, i) => {
        const d = -70 + i * 3.5, mid = i === 20, big = i % 5 === 0;
        const [x1, y1] = at(d, R), [x2, y2] = at(d, R - (mid ? 62 : big ? 40 : 24));
        const near = Math.max(0, 1 - Math.abs(d - a) / 9);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W} strokeWidth={mid ? 12 : 7} strokeLinecap="round" opacity={mid ? 1 : 0.35 + 0.65 * near} />;
      })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={W} strokeWidth={11} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={118 + 8 * ok} fill={W} />
      <circle cx={cx} cy={cy} r={126 + 34 * ok} fill="none" stroke={W} strokeWidth={6} opacity={0.55 * ok} />
      <text x={cx} y={cy + 47} textAnchor="middle" fontSize={132} fontWeight={800} fill={V}>E</text>
      <g transform={`translate(${cx + 88} ${cy - 88}) scale(${ok})`}>
        <circle r={38} fill="#2BD576" stroke={W} strokeWidth={7} />
        <path d="M-15 1 L-4 12 L16 -11" fill="none" stroke={W} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <polyline points={pts} fill="none" stroke={W} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={60} cy={640} r={11} fill={W} /><circle cx={660} cy={640} r={11} fill={W} />
    </Stage>
  );
};

/* ------------------------------------------------ Metronom */
export const MetronomeScene = () => {
  const { p } = useLoop();
  // 4 sn = 8 vuruş; sarkaç uçlardayken vurur
  const beatPos = p * 8;
  const beat = Math.floor(beatPos) % 4;
  const hit = Math.exp(-(beatPos % 1) * 5);
  const a = 30 * Math.cos(Math.PI * beatPos);
  return (
    <Stage>
      {[-1, 1].map((s) => {
        const on = (s === 1) === (Math.floor(beatPos) % 2 === 0);
        return [0, 1, 2].map((i) => (
          <path key={`${s}${i}`} d={`M${360 + s * (218 + i * 38)} ${225 - i * 22} q${s * (26 + i * 5)} ${62 + i * 22} 0 ${124 + i * 44}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={on ? Math.max(0, hit * 1.2 - i * 0.22) : 0} />
        ));
      })}
      <path d="M296 92 Q300 74 320 74 H400 Q420 74 424 92 L522 520 Q528 548 498 548 H222 Q192 548 198 520 Z" fill={INK} />
      <path d="M318 122 H402 L468 430 H252 Z" fill="#2C2C33" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={344} x2={376} y1={158 + i * 30} y2={158 + i * 30} stroke={W} strokeWidth={5} strokeLinecap="round" opacity={0.4} />)}
      <g transform={`rotate(${a} 360 452)`}>
        <line x1={360} y1={452} x2={360} y2={86} stroke={W} strokeWidth={11} strokeLinecap="round" />
        <path d="M326 196 H394 L384 254 H336 Z" fill={P} stroke={W} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <path d="M244 430 H476 L496 520 Q498 530 488 530 H232 Q222 530 224 520 Z" fill={INK} />
      <circle cx={360} cy={478} r={19} fill={W} />
      {[0, 1, 2, 3].map((i) => {
        const on = i === beat;
        return <circle key={i} cx={225 + i * 90} cy={636} r={19 + (on ? 12 * hit : 0)} fill={on ? (i === 0 ? V : INK) : INK} opacity={on ? 1 : 0.22} />;
      })}
    </Stage>
  );
};

/* ------------------------------------------------ Akorlar */
/** Tel sırası kalından inceye; -1 çalınmaz, 0 boş */
const SHAPES: { name: string; f: number[]; finger: number[] }[] = [
  { name: "Am", f: [-1, 0, 2, 2, 1, 0], finger: [0, 0, 2, 3, 1, 0] },
  { name: "C", f: [-1, 3, 2, 0, 1, 0], finger: [0, 3, 2, 0, 1, 0] },
  { name: "G", f: [3, 2, 0, 0, 0, 3], finger: [2, 1, 0, 0, 0, 3] },
];
export const ChordsScene = () => {
  const { f, n } = useLoop();
  const seg = n / SHAPES.length;
  const i = Math.floor(f / seg) % SHAPES.length, t = f % seg;
  const now = SHAPES[i], next = SHAPES[(i + 1) % SHAPES.length];
  const m = interpolate(t, [seg - 11, seg - 1], [0, 1], { ...clamp, easing: ease });
  const X = (s: number) => 180 + s * 72, H = 118, top = 186;
  const spot = (sh: (typeof SHAPES)[0], finger: number) => {
    const s = sh.finger.indexOf(finger);
    return [X(s), top + (sh.f[s] - 0.5) * H];
  };
  const pop = interpolate(t, [0, 7], [0.86, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <Stage>
      <text x={360} y={104} textAnchor="middle" fontSize={112} fontWeight={800} fill={W} opacity={1 - m} transform={`translate(360 70) scale(${pop}) translate(-360 -70)`}>{now.name}</text>
      <rect x={160} y={top} width={400} height={H * 4} rx={14} fill={INK} />
      {[1, 2, 3].map((k) => <line key={k} x1={160} x2={560} y1={top + k * H} y2={top + k * H} stroke={W} strokeWidth={4} opacity={0.28} />)}
      <rect x={154} y={top - 10} width={412} height={16} rx={8} fill={W} />
      {now.f.map((fr, s) => {
        const since = t - 5 - s * 1.6;
        const amp = fr < 0 || since < 0 ? 0 : 9 * Math.exp(-since / 9) * (1 - m);
        const d = `M${X(s)} ${top} Q${X(s) + amp * 2 * Math.sin(since * 2.3)} ${top + H * 2} ${X(s)} ${top + H * 4}`;
        return (
          <g key={s}>
            <path d={d} fill="none" stroke={W} strokeWidth={8 - s * 0.9} opacity={fr < 0 ? 0.3 : 0.95} />
            <g opacity={1 - m} transform={`translate(${X(s)} ${top - 34})`} stroke={W} strokeWidth={6} fill="none" strokeLinecap="round">
              {fr === 0 && <circle r={11} />}
              {fr < 0 && <path d="M-9 -9 L9 9 M9 -9 L-9 9" />}
            </g>
          </g>
        );
      })}
      {[1, 2, 3].map((g) => {
        const [x0, y0] = spot(now, g), [x1, y1] = spot(next, g);
        return (
          <g key={g} transform={`translate(${x0 + (x1 - x0) * m} ${y0 + (y1 - y0) * m}) scale(${1 + 0.1 * Math.sin(Math.PI * m)})`}>
            <circle r={33} fill={V} stroke={W} strokeWidth={6} />
            <text y={12.5} textAnchor="middle" fontSize={35} fontWeight={800} fill={W}>{g}</text>
          </g>
        );
      })}
    </Stage>
  );
};

/* ------------------------------------------------ Repertuvar */
const SHEETS = [
  { c: V, chords: ["Am", "F", "C", "G"], w: [0.9, 0.7, 0.82, 0.55] },
  { c: T, chords: ["D", "A", "Bm", "G"], w: [0.75, 0.92, 0.6, 0.8] },
  { c: Y, chords: ["Em", "C", "G", "D"], w: [0.85, 0.6, 0.95, 0.7] },
];
export const RepertoireScene = () => {
  const { f, n } = useLoop();
  const seg = n / 3, i = Math.floor(f / seg), t = f % seg;
  const m = interpolate(t, [seg - 17, seg - 1], [0, 1], { ...clamp, easing: ease });
  // 0 ön, 1 orta, 2 arka
  const pose = (d: number) => ({ x: 0, y: -40 * d, r: d === 0 ? 0 : d === 1 ? 7 : -7, s: 1 - 0.07 * d });
  const mix = (a: number, b: number) => a + (b - a) * m;
  return (
    <Stage>
      {[2, 1, 0].map((d) => {
        const sheet = SHEETS[(i + d) % 3];
        const a = pose(d), b = pose(d === 0 ? 2 : d - 1);
        // Öndeki sayfa yana çekilip arkaya geçer
        const out = d === 0 ? Math.sin(Math.PI * m) : 0;
        const order = d === 0 && m > 0.5 ? -1 : 3 - d;
        return { order, node: (
          <g key={sheet.c} transform={`translate(${360 + mix(a.x, b.x) + out * 195} ${390 + mix(a.y, b.y)}) rotate(${mix(a.r, b.r) + out * 9}) scale(${mix(a.s, b.s) * (1 - 0.2 * out)})`}>
            <rect x={-190} y={-250} width={380} height={500} rx={34} fill={INK} opacity={0.12} transform="translate(0 12)" />
            <rect x={-190} y={-250} width={380} height={500} rx={34} fill={W} />
            <rect x={-150} y={-208} width={190} height={26} rx={13} fill={INK} />
            <rect x={-150} y={-166} width={110} height={16} rx={8} fill={INK} opacity={0.25} />
            {sheet.chords.map((c, k) => {
              const y = -92 + k * 84;
              const lit = d === 0 ? interpolate(t, [4 + k * 5, 8 + k * 5], [0, 1], clamp) : 0;
              return (
                <g key={k}>
                  <text x={-150 + (k % 2) * 90} y={y} fontSize={31} fontWeight={800} fill={sheet.c === Y ? "#D79F00" : sheet.c}>{c}</text>
                  <rect x={-150} y={y + 14} width={300 * sheet.w[k]} height={16} rx={8} fill={INK} opacity={0.16} />
                  <rect x={-150} y={y + 14} width={300 * sheet.w[k] * lit} height={16} rx={8} fill={sheet.c} opacity={0.9 * (1 - m)} />
                </g>
              );
            })}
          </g>
        ) };
      }).sort((a, b) => a.order - b.order).map((x) => x.node)}
    </Stage>
  );
};

/* ------------------------------------------------ Kayıt */
export const RecorderScene = () => {
  const { f, n, p } = useLoop();
  const N = 25;
  // Desen döngü boyunca tam bir tur kayar
  const amp = (k: number) => {
    const j = ((k % N) + N) % N;
    return 0.18 + 0.82 * Math.abs(Math.sin(j * 1.9) * Math.cos(j * 0.73));
  };
  const shift = p * N;
  const rec = 0.5 + 0.5 * wave(p, 4, 0.25);
  return (
    <Stage>
      <Rings p={p} c={W} y={262} from={130} to={300} />
      <circle cx={360} cy={262} r={150} fill={W} opacity={0.16} />
      <rect x={302} y={124} width={116} height={196} rx={58} fill={W} />
      {[176, 208, 240].map((y) => <line key={y} x1={330} x2={390} y1={y} y2={y} stroke={V} strokeWidth={9} strokeLinecap="round" opacity={0.85} />)}
      <path d="M262 262 V270 A98 98 0 0 0 458 270 V262" fill="none" stroke={W} strokeWidth={16} strokeLinecap="round" />
      <path d="M360 370 V414 M306 416 H414" stroke={W} strokeWidth={16} strokeLinecap="round" />
      <circle cx={474} cy={136} r={24} fill="#FF453A" stroke={W} strokeWidth={7} opacity={0.45 + 0.55 * rec} />
      <clipPath id="band"><rect x={40} y={460} width={640} height={220} /></clipPath>
      <g clipPath="url(#band)">
        {Array.from({ length: N + 2 }, (_, k) => {
          const slot = k - (shift % 1);
          const x = 40 + slot * 26.6, edge = Math.min(1, Math.max(0, (x - 36) / 90), Math.max(0, (690 - x) / 90));
          const h = Math.max(12, 170 * amp(k + Math.floor(shift)) * (0.86 + 0.14 * Math.sin((TAU * f * 6) / n + k)));
          return <rect key={k} x={x - 7} y={570 - h / 2} width={14} height={h} rx={7} fill={W} opacity={edge} />;
        })}
      </g>
    </Stage>
  );
};

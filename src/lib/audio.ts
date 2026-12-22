/** Web Audio yardımcıları — enstrüman örnekleri ve metronom vuruşu. */

let ctx: AudioContext | null = null;
let master: AudioNode | null = null;

/** Yalnızca kullanıcı etkileşimi içinde çağrılmalı (tarayıcı kuralı) */
export function audio(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: "interactive" });
    const comp = ctx.createDynamicsCompressor();
    // Yalnızca taşmayı önler; varsayılan ayar vuruşları ezip parlatıyordu
    comp.threshold.value = -10;
    comp.ratio.value = 4;
    comp.connect(ctx.destination);
    master = comp;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export const audioUnlocked = () => ctx?.state === "running";
export const midiToHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export type SoundId = "guitar" | "ukulele" | "piano" | "bass";
export interface Note { midi: number; at: number; gain?: number }

/**
 * Örnekler üç yarım seste bir. `cutoff` tiz parlaklığı yumuşatır (Hz).
 * Ukulele, gitarın 4 yarım ses pes örneğini yukarı kaydırır: küçük gövde tınısı.
 */
const SOUND: Record<SoundId, { dir: string; lo: number; hi: number; level: number; cutoff: number; shift: number }> = {
  guitar: { dir: "guitar", lo: 39, hi: 72, level: 1, cutoff: 2600, shift: 0 },
  ukulele: { dir: "guitar", lo: 39, hi: 72, level: 1, cutoff: 2800, shift: -4 },
  piano: { dir: "piano", lo: 60, hi: 87, level: 1, cutoff: 2200, shift: 0 },
  bass: { dir: "bass", lo: 27, hi: 45, level: 5, cutoff: 2000, shift: 0 },
};
const samples = new Map<string, Promise<AudioBuffer>>();

function nearest(id: SoundId, midi: number) {
  const { lo, hi, shift } = SOUND[id];
  return Math.max(lo, Math.min(hi, lo + Math.round((midi + shift - lo) / 3) * 3));
}

function load(ac: BaseAudioContext, id: SoundId, base: number): Promise<AudioBuffer> {
  const url = `/sounds/${SOUND[id].dir}/${base}.mp3`;
  let p = samples.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(url))))
      .then((b) => ac.decodeAudioData(b));
    // Bağlantı koptuysa sonraki basışta yeniden denensin
    p.catch(() => samples.delete(url));
    samples.set(url, p);
  }
  return p;
}

/** İlk dokunuşta ses motorunu açar; kullanıcı tele gelene kadar motor hazır olur */
let armed = false;
function unlockOnFirstTouch() {
  if (armed) return;
  armed = true;
  const events = ["pointerdown", "pointerup", "keydown"] as const;
  const open = () => {
    void audio().resume().then(() => events.forEach((e) => window.removeEventListener(e, open, true))).catch(() => {});
  };
  events.forEach((e) => window.addEventListener(e, open, true));
}

/**
 * Örnekleri dokunulmadan önce indirip çözer, böylece ilk nota beklemez.
 * Çözme işi çevrimdışı bağlamda yapılır: tarayıcı bunun için dokunuş istemez.
 */
export function warmUp(id: SoundId, midis: number[]) {
  unlockOnFirstTouch();
  const off = new OfflineAudioContext(1, 1, 44100);
  new Set(midis.map((m) => nearest(id, m))).forEach((base) => void load(off, id, base).catch(() => {}));
}

let ringing: { src: AudioBufferSourceNode; gain: GainNode }[] = [];
let request = 0;

/**
 * Notaları gerçek enstrüman örnekleriyle çalar. Tüm örnekler hazır olunca
 * birlikte başlar. `cut` önceki akoru kısa bir geçişle susturur.
 */
export async function playNotes(id: SoundId, notes: Note[], cut = true): Promise<void> {
  const ac = audio(); // iOS: ses, dokunma anında eşzamanlı açılmalı
  const mine = cut ? ++request : request;
  let buffers: AudioBuffer[];
  try {
    buffers = await Promise.all(notes.map((n) => load(ac, id, nearest(id, n.midi))));
  } catch {
    return;
  }
  // Örnekler yüklenirken başka akora basıldıysa eskisini çalma
  if (cut && mine !== request) return;
  const now = ac.currentTime + 0.01;
  if (cut) {
    ringing.forEach(({ src, gain }) => {
      gain.gain.setTargetAtTime(0, now, 0.04);
      src.stop(now + 0.3);
    });
    ringing = [];
  }
  const soft = ac.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = SOUND[id].cutoff;
  soft.Q.value = -3; // tepe yapmayan, yumuşak eğim (dB)
  soft.connect(master!);
  notes.forEach((n, i) => {
    const src = ac.createBufferSource();
    src.buffer = buffers[i];
    src.playbackRate.value = Math.pow(2, (n.midi - nearest(id, n.midi)) / 12);
    const gain = ac.createGain();
    gain.gain.value = SOUND[id].level * (n.gain ?? 1);
    src.connect(gain).connect(soft);
    src.start(now + n.at);
    const item = { src, gain };
    ringing.push(item);
    src.onended = () => { ringing = ringing.filter((x) => x !== item); };
  });
}

/** Tek ses; önceki sesler tınlamaya devam eder */
export const pluck = (midi: number, id: SoundId = "guitar") => void playNotes(id, [{ midi, at: 0 }], false);

export function click(time: number, accent: boolean) {
  const ac = audio();
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.frequency.value = accent ? 1760 : 1175;
  g.gain.setValueAtTime(accent ? 0.6 : 0.38, time);
  g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
  o.connect(g).connect(master!);
  o.start(time);
  o.stop(time + 0.06);
}

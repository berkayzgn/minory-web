import { useEffect, useRef, useState } from "react";
import type { Locale } from "../../data/chords/catalog";
import { NOTE_SEQUENCE, SOLFEGE } from "../../data/chords/theory";
import { audio, pluck, type SoundId } from "../../lib/audio";
import { detectPitch } from "../../lib/pitch";
import { InstrumentSwitch, RootKeys } from "../chords/ChordPicker";
import { Strings } from "../Strings";
import { Icon } from "../ui/Icon";

interface Tuning { en: string; tr: string; notes: number[] }
const INSTRUMENTS: { id: string; en: string; tr: string; sound: SoundId; tunings: Tuning[] }[] = [
  { id: "guitar", en: "Guitar", tr: "Gitar", sound: "guitar", tunings: [
    { en: "Standard", tr: "Standart", notes: [40, 45, 50, 55, 59, 64] },
    { en: "Drop D", tr: "Drop D", notes: [38, 45, 50, 55, 59, 64] },
    { en: "Half step down", tr: "Yarım ses aşağı", notes: [39, 44, 49, 54, 58, 63] },
  ] },
  { id: "bass", en: "Bass", tr: "Bas", sound: "bass", tunings: [{ en: "Standard", tr: "Standart", notes: [28, 33, 38, 43] }] },
  { id: "ukulele", en: "Ukulele", tr: "Ukulele", sound: "ukulele", tunings: [{ en: "Standard", tr: "Standart", notes: [67, 60, 64, 69] }] },
  { id: "violin", en: "Violin", tr: "Keman", sound: "guitar", tunings: [{ en: "Standard", tr: "Standart", notes: [55, 62, 69, 76] }] },
  { id: "chromatic", en: "Chromatic", tr: "Kromatik", sound: "piano", tunings: [{ en: "Any note", tr: "Her nota", notes: [] }] },
];

const T = {
  en: { inst: "Instrument", tuning: "Tuning", any: "Shows whatever note you play. Tap a key to hear it.", start: "Start tuning", stop: "Stop", idle: "Play one string at a time", listen: "Listening…", low: "Too low", high: "Too high", ok: "In tune", denied: "The browser blocked the microphone. Allow it in the address bar, then try again.", ref: "Tap a string to hear its pitch.", priv: "Sound is analysed on your device and never uploaded." },
  tr: { inst: "Enstrüman", tuning: "Akort", any: "Ne çalarsan notasını gösterir. Tuşa dokun, sesini duy.", start: "Akorda başla", stop: "Durdur", idle: "Telleri tek tek çal", listen: "Dinliyorum…", low: "Pes kaldı, ger", high: "Tiz kaçtı, gevşet", ok: "Tamamdır", denied: "Tarayıcı mikrofonu engelledi. Adres çubuğundan izin verip tekrar dene.", ref: "Tele dokun, sesini duy.", priv: "Ses cihazında analiz edilir, hiçbir yere gönderilmez." },
};
const nameOf = (m: number) => NOTE_SEQUENCE[((m % 12) + 12) % 12];

export function TunerTool({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [inst, setInst] = useState(INSTRUMENTS[0]);
  const [tuning, setTuning] = useState(INSTRUMENTS[0].tunings[0]);
  const [done, setDone] = useState<number[]>([]);
  const [on, setOn] = useState(false);
  const [err, setErr] = useState(false);
  const [hz, setHz] = useState<number | null>(null);
  const stopRef = useRef<() => void>(() => {});
  useEffect(() => () => stopRef.current(), []);

  const choose = (i: (typeof INSTRUMENTS)[number], x: Tuning) => { setInst(i); setTuning(x); setDone([]); };

  const start = async () => {
    setErr(false);
    setDone([]);
    try {
      const ac = audio();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const src = ac.createMediaStreamSource(stream);
      const an = ac.createAnalyser();
      an.fftSize = 4096;
      src.connect(an);
      const buf = new Float32Array(an.fftSize);
      let recent: number[] = [];
      let silent = 0;
      const id = window.setInterval(() => {
        an.getFloatTimeDomainData(buf);
        const p = detectPitch(buf, ac.sampleRate);
        if (p === null) {
          if (++silent > 14) { recent = []; setHz(null); }
          return;
        }
        silent = 0;
        // Yeni bir tele geçildiyse eski ölçümleri at
        if (recent.length && Math.abs(1200 * Math.log2(p / recent[recent.length - 1])) > 80) recent = [];
        recent = [...recent, p].slice(-5);
        setHz([...recent].sort((a, b) => a - b)[Math.floor(recent.length / 2)]);
      }, 70);
      stopRef.current = () => {
        clearInterval(id);
        stream.getTracks().forEach((x) => x.stop());
        src.disconnect();
        setOn(false);
        setHz(null);
        stopRef.current = () => {};
      };
      setOn(true);
    } catch {
      setErr(true);
    }
  };

  const midi = hz ? 69 + 12 * Math.log2(hz / 440) : null;
  const target = midi === null ? null : tuning.notes.length ? tuning.notes.reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a)) : Math.round(midi);
  const cents = midi !== null && target !== null ? (midi - target) * 100 : null;
  const ok = cents !== null && Math.abs(cents) < 5;
  const color = cents === null ? "#C9CAD1" : ok ? "#16A34A" : cents < 0 ? "#C2700A" : "#D92D20";
  const pos = cents === null ? null : Math.max(-10, Math.min(10, cents / 5));

  useEffect(() => {
    if (ok && target !== null) setDone((d) => (d.includes(target) ? d : [...d, target]));
  }, [ok, target]);

  // Mobilde sıra: enstrüman, gösterge, teller. Masaüstünde gösterge sağda durur.
  return (
    <div className="grid gap-6 rounded-[2rem] bg-white p-5 text-ink shadow-float sm:p-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-4">
      <div className="min-w-0">
        <InstrumentSwitch tight label={t.inst} items={INSTRUMENTS.map((x) => ({ name: x[locale], on: x === inst, pick: { onPick: () => choose(x, x.tunings[0]) } }))} />
        <div role="group" aria-label={t.tuning} className={`-ml-2.5 mt-2 min-h-[2.75rem] items-center ${inst.tunings.length > 1 ? "flex" : "hidden lg:block"}`}>
          {inst.tunings.length > 1 && inst.tunings.map((x) => (
            <button key={x.en} type="button" aria-pressed={x === tuning} onClick={() => choose(inst, x)} className={`min-h-[2.75rem] rounded-lg px-2.5 text-sm font-bold sm:text-base ${x === tuning ? "text-primary" : "text-ink/65 hover:text-ink"}`}>{x[locale]}</button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center rounded-3xl bg-paper p-5 text-center sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <p role="status" className="h-8 font-display text-2xl font-extrabold" style={{ color: cents === null ? "#55555f" : color }}>
          {cents === null ? (on ? t.listen : t.idle) : ok ? t.ok : cents < 0 ? t.low : t.high}
        </p>
        <div className="relative my-5 flex h-20 items-center justify-between lg:h-24" aria-hidden="true">
          {Array.from({ length: 21 }, (_, i) => {
            const near = pos === null ? 0 : Math.max(0, 1 - Math.abs(i - 10 - pos) / 1.6);
            return <span key={i} className="relative w-[2%] overflow-hidden rounded-full bg-ink/10" style={{ height: i === 10 ? "100%" : "54%" }}><span className="absolute inset-0 transition-opacity duration-100" style={{ background: color, opacity: i === 10 && ok ? 1 : near }} /></span>;
          })}
        </div>
        <p className="font-display text-6xl font-extrabold leading-none transition-colors" style={{ color }}>
          <span className="tuner-note">{target === null ? "–" : nameOf(target)}</span>{locale === "tr" && target !== null && <small className="ml-2 text-xl font-bold">{SOLFEGE[nameOf(target)]}</small>}
        </p>
        <p className="tuner-hz mb-5 mt-2 h-6 font-bold tabular-nums text-ink/70">{hz ? `${hz.toFixed(1)} Hz${cents !== null ? ` · ${cents > 0 ? "+" : ""}${cents.toFixed(0)} cent` : ""}` : ""}</p>
        <button type="button" onClick={() => (on ? stopRef.current() : void start())} className={`btn w-full !min-h-[3.25rem] text-lg text-white ${on ? "bg-ink" : "bg-primary hover:bg-deep"}`}>
          <Icon name={on ? "stop" : "recorder"} />{on ? t.stop : t.start}
        </button>
        {err && <p role="alert" className="mt-3 font-semibold text-[#B42318]">{t.denied}</p>}
        <p className="mt-3 text-sm text-ink/70">{t.priv}</p>
      </div>

      <div className="min-w-0 lg:min-h-[19.5rem]">
        {tuning.notes.length > 0 ? (
          <>
            <Strings key={inst.id} locale={locale} notes={tuning.notes} sound={inst.sound} target={target} done={done} hover={!on} compact />
            <p className="mt-3 text-sm text-ink/70">{t.ref}</p>
          </>
        ) : (
          <>
            <div className="rounded-xl bg-ink/15 p-[2px]"><RootKeys root={target === null ? "" : nameOf(target)} pick={(n) => ({ onPick: () => pluck(60 + NOTE_SEQUENCE.indexOf(n as "C"), "piano") })} locale={locale} label={inst[locale]} /></div>
            <p className="mt-3 text-sm text-ink/70">{t.any}</p>
          </>
        )}
      </div>
    </div>
  );
}

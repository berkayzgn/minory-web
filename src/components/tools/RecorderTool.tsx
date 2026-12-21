import { useEffect, useRef, useState } from "react";
import type { Locale } from "../../data/chords/catalog";
import { audio } from "../../lib/audio";
import { Icon } from "../ui/Icon";

const T = {
  en: { rec: "Record", stop: "Stop", take: "Take", empty: "Your takes will show up here. Try playing the same phrase twice and comparing.", denied: "The browser blocked the microphone. Allow it in the address bar, then try again.", priv: "Takes stay in this tab. Download the ones you want to keep before closing it.", dl: "Download" },
  tr: { rec: "Kaydet", stop: "Durdur", take: "Kayıt", empty: "Kayıtların burada görünecek. Aynı cümleyi iki kez çalıp karşılaştırmayı dene.", denied: "Tarayıcı mikrofonu engelledi. Adres çubuğundan izin verip tekrar dene.", priv: "Kayıtlar yalnızca bu sekmede durur. Saklamak istediklerini kapatmadan önce indir.", dl: "İndir" },
};
const BARS = 90;
const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${(s % 60).toFixed(1).padStart(4, "0")}`;

export function RecorderTool({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [levels, setLevels] = useState<number[]>([]);
  const [sec, setSec] = useState(0);
  const [on, setOn] = useState(false);
  const [err, setErr] = useState(false);
  const [takes, setTakes] = useState<{ n: number; url: string; sec: number; ext: string }[]>([]);
  const stopRef = useRef<() => void>(() => {});
  const urls = useRef<string[]>([]);
  useEffect(() => () => { stopRef.current(); urls.current.forEach((u) => URL.revokeObjectURL(u)); }, []);

  const start = async () => {
    setErr(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const ac = audio();
      const src = ac.createMediaStreamSource(stream);
      const an = ac.createAnalyser();
      src.connect(an);
      const buf = new Float32Array(an.fftSize);
      const mr = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      const t0 = performance.now();
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => {
        const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType }));
        urls.current.push(url);
        const len = (performance.now() - t0) / 1000;
        setTakes((x) => [{ n: x.length + 1, url, sec: len, ext: mr.mimeType.includes("mp4") ? "m4a" : "webm" }, ...x]);
      };
      setLevels([]);
      const id = window.setInterval(() => {
        an.getFloatTimeDomainData(buf);
        let p = 0;
        for (const v of buf) p = Math.max(p, Math.abs(v));
        setLevels((l) => [...l, Math.min(1, p * 2.2)].slice(-BARS));
        setSec((performance.now() - t0) / 1000);
      }, 60);
      mr.start();
      setOn(true);
      stopRef.current = () => {
        clearInterval(id);
        mr.stop();
        stream.getTracks().forEach((x) => x.stop());
        src.disconnect();
        setOn(false);
        stopRef.current = () => {};
      };
    } catch {
      setErr(true);
    }
  };

  return (
    <div className="rounded-[2rem] bg-white p-5 text-ink shadow-float sm:p-8">
      <div className="flex h-40 items-center justify-end gap-[2px] overflow-hidden rounded-3xl bg-paper px-4 sm:gap-[3px]" aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => {
          const v = levels[levels.length - BARS + i];
          return <span key={i} className={`w-full max-w-[5px] rounded-full ${v === undefined ? "bg-ink/15" : "bg-primary"}`} style={{ height: `${v === undefined ? 5 : 6 + v * 88}%` }} />;
        })}
      </div>
      <p className="my-5 text-center font-display text-4xl font-bold tabular-nums tracking-tight">{clock(sec)}</p>
      <button type="button" onClick={() => (on ? stopRef.current() : void start())} className={`btn w-full !min-h-[3.625rem] text-lg text-white ${on ? "bg-[#D92D20]" : "bg-primary hover:bg-deep"}`}>
        <Icon name={on ? "stop" : "recorder"} />{on ? t.stop : t.rec}
      </button>
      {err && <p role="alert" className="mt-3 font-semibold text-[#B42318]">{t.denied}</p>}
      {takes.length === 0 ? <p className="mt-6 text-ink/70">{t.empty}</p> : (
        <ul className="mt-6 space-y-3">
          {takes.map((x) => (
            <li key={x.url} className="flex flex-wrap items-center gap-3 rounded-2xl bg-paper p-3">
              <span className="w-24 font-bold">{t.take} {x.n}</span>
              <audio controls src={x.url} className="h-10 min-w-[12.5rem] flex-1" />
              <a href={x.url} download={`minory-${x.n}.${x.ext}`} aria-label={`${t.dl}: ${t.take} ${x.n}`} className="grid h-11 w-11 place-items-center rounded-full bg-ink/[.07] hover:bg-ink/15"><Icon name="download" /></a>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-5 text-sm text-ink/70">{t.priv}</p>
    </div>
  );
}

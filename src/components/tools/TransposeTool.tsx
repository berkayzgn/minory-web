import { useState } from "react";
import type { Locale } from "../../data/chords/catalog";
import { transpose } from "../../lib/transpose";
import { Icon } from "../ui/Icon";

const T = {
  en: { input: "Paste your chords and lyrics", out: "Transposed", semi: "semitones", copy: "Copy", copied: "Copied", flats: "Write flats (Bb)", down: "Down a semitone", up: "Up a semitone",
    song: "Am        F\nStreetlights humming an old tune\nC         G\nSix strings under a paper moon\n\nF         C\nSo play it slow, play it low\nG         Am\nLet the last chord ring and go" },
  tr: { input: "Akorları ve sözleri yapıştır", out: "Transpoze edilmiş hâli", semi: "yarım ses", copy: "Kopyala", copied: "Kopyalandı", flats: "Bemol yaz (Bb)", down: "Yarım ses in", up: "Yarım ses çık",
    song: "Am        F\nSokak lambası eski bir şarkı\nC         G\nAltı telin altında kâğıttan ay\n\nF         C\nYavaş çal, alçaktan çal\nG         Am\nSon akor kendi kendine sussun" },
};

export function TransposeTool({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [text, setText] = useState(t.song);
  const [n, setN] = useState(2);
  const [flats, setFlats] = useState(false);
  const [copied, setCopied] = useState(false);
  const lines = transpose(text, n, flats);
  const copy = async () => {
    await navigator.clipboard.writeText(lines.map((l) => l.text).join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  const btn = "grid h-14 w-14 place-items-center rounded-full bg-primary font-display text-3xl font-bold text-white hover:bg-deep";
  return (
    <div className="rounded-[2rem] bg-white p-5 text-ink shadow-float sm:p-8">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <button type="button" className={btn} onClick={() => setN(Math.max(-11, n - 1))} aria-label={t.down}>−</button>
        <p className="min-w-[6.875rem] text-center" role="status"><span className="block font-display text-5xl font-extrabold leading-none tabular-nums">{n > 0 ? `+${n}` : n}</span><span className="text-sm font-semibold text-ink/70">{t.semi}</span></p>
        <button type="button" className={btn} onClick={() => setN(Math.min(11, n + 1))} aria-label={t.up}>+</button>
        <label className="ml-auto flex min-h-[2.75rem] cursor-pointer items-center gap-2 font-semibold"><input type="checkbox" className="h-5 w-5 accent-primary" checked={flats} onChange={(e) => setFlats(e.target.checked)} />{t.flats}</label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block min-w-0">
          <span className="mb-2 block font-bold">{t.input}</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} wrap="off" className="h-[21.25rem] w-full resize-none overflow-auto rounded-2xl border-2 border-ink/15 bg-white p-4 font-mono text-[0.9375rem] leading-7 focus:border-primary focus:outline-none" />
        </label>
        <div className="min-w-0">
          <div className="mb-2 flex h-6 items-center justify-between"><span className="font-bold">{t.out}</span>
            <button type="button" onClick={() => void copy()} className="flex min-h-[2.75rem] items-center gap-1.5 font-bold text-primary"><Icon name="copy" className="h-4 w-4" />{copied ? t.copied : t.copy}</button>
          </div>
          <pre className="h-[21.25rem] overflow-auto rounded-2xl bg-paper p-4 font-mono text-[0.9375rem] leading-7">{lines.map((l, i) => <span key={i} className={l.chords ? "font-bold text-primary" : ""}>{l.text}{"\n"}</span>)}</pre>
        </div>
      </div>
    </div>
  );
}

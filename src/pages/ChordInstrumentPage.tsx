import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChordFinder } from "../components/chords/ChordFinder";
import { Breadcrumbs, InstrumentTabs } from "../components/chords/ChordUI";
import { MiniChord } from "../components/chords/MiniChord";
import { DownloadCta } from "../components/DownloadCta";
import { PageLayout } from "../components/layout/PageLayout";
import { SEOHead } from "../components/SEOHead";
import { chordPath } from "../constants/chordRoutes";
import { chordsForInstrument, findChord, instrumentBySlug, instrumentName, NOTE_SEQUENCE, type Locale } from "../data/chords/catalog";
import { CHORD_TYPES, SOLFEGE } from "../data/chords/theory";
import { instrumentLabel, typeDescription, typeLabel } from "../seo/chordCopy";
import { instrumentSeo } from "../seo/chordSeo";
import { ChordNotFound } from "./ChordNotFound";

const STARTERS: Record<string, string[]> = {
  guitar: ["e-minor", "a-minor", "c-major", "g-major", "d-major", "e-major", "a-major", "d-minor", "f-major", "b-minor", "g-7", "c-maj7"],
  ukulele: ["c-major", "a-minor", "f-major", "g-major", "g-7", "d-minor", "e-minor", "c-maj7", "d-major", "a-major", "c-7", "a-7"],
  piano: ["c-major", "f-major", "g-major", "a-minor", "d-minor", "e-minor", "c-maj7", "g-7"],
};
const T = {
  en: { start: "Learn these first", all: "The full list", filter: "Filter: Am, maj7, sus…", none: "No chord matches that.", types: "What the chord types mean", intro: (i: string, n: number) => `All ${n} ${i} chords with diagrams you can hear. Pick a root and a type, press play, then compare it with what your hands are doing.` },
  tr: { start: "Önce bunları öğren", all: "Tam liste", filter: "Filtrele: Am, maj7, sus…", none: "Buna uyan akor yok.", types: "Akor tipleri ne demek?", intro: (i: string, n: number) => `${n} ${i} akorunun tamamı, dinleyebileceğin şemalarla. Kök sesi ve tipi seç, dinle, sonra elinden çıkan sesle karşılaştır.` },
};

export function ChordInstrumentPage({ locale }: { locale: Locale }) {
  const { instrument: slug = "" } = useParams();
  const [q, setQ] = useState("");
  const instrument = instrumentBySlug(slug, locale);
  if (!instrument) return <ChordNotFound locale={locale} />;

  const t = T[locale];
  const tr = locale === "tr";
  const entries = chordsForInstrument(instrument.id);
  const name = instrumentName(instrument, locale);
  const inst = instrumentLabel(instrument.id, locale);
  const query = q.trim().toLowerCase();
  const hit = entries.filter((e) => !query || [e.name, e.altName ?? "", e.type.id].some((s) => s.toLowerCase().includes(query)));

  return (
    <PageLayout locale={locale}>
      <SEOHead meta={instrumentSeo(instrument, locale)} />
      <main id="main-content">
        <section className="bg-teal pb-12 pt-24 lg:min-h-[100svh] lg:pb-8 lg:pt-[max(6.5rem,calc(50svh-17rem))]">
          <div className="wrap">
            <ChordFinder key={instrument.id} locale={locale} fixed={instrument.id} lead={t.intro(inst, entries.length)}>
              <Breadcrumbs instrument={instrument} locale={locale} />
              <h1 className="h-hero">{tr ? `${name} akorları` : `${name} chords`}</h1>
              <p className="mb-3 mt-3 hidden max-w-xl text-lg leading-relaxed sm:block">{t.intro(inst, entries.length)}</p>
              <InstrumentTabs instrument={instrument} locale={locale} />
            </ChordFinder>
          </div>
        </section>
        <section className="wrap py-16 lg:py-16">
          <h2 className="h-sec mb-8">{t.start}</h2>
          <div className={`grid ${instrument.id === "piano" ? "gap-3 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6"}`}>
            {STARTERS[instrument.id].map((s) => { const c = findChord(instrument.id, s); return c && <MiniChord key={s} entry={c} locale={locale} />; })}
          </div>
        </section>
        <section className="bg-[#EFEAFB] py-16 lg:py-16">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <h2 className="h-sec">{t.all}</h2>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.filter} aria-label={t.filter} className="h-[3.25rem] w-full max-w-sm rounded-full border-2 border-ink/20 bg-white px-6 font-semibold placeholder:text-ink/60 focus:border-primary focus:outline-none" />
            </div>
            {hit.length === 0 && <p>{t.none}</p>}
            <div className="space-y-3">
              {NOTE_SEQUENCE.map((r) => {
                const row = hit.filter((e) => e.root === r);
                return row.length > 0 && (
                  <div key={r} className="grid gap-3 rounded-3xl bg-white p-4 sm:grid-cols-[6.875rem_1fr] sm:p-5">
                    <h3 className="font-display text-3xl font-extrabold">{r}{tr && <small className="ml-2 text-sm font-semibold text-ink/70 sm:ml-0 sm:block">{SOLFEGE[r]}</small>}</h3>
                    <ul className="flex flex-wrap gap-2">{row.map((c) => <li key={c.slug}><Link to={chordPath(c, instrument, locale)} className="chip bg-ink/[.06] hover:bg-primary hover:text-white">{c.name}</Link></li>)}</ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <section className="wrap py-16 lg:py-16">
          <h2 className="h-sec mb-10">{t.types}</h2>
          <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {CHORD_TYPES.filter((x) => entries.some((e) => e.type.id === x.id)).map((x) => (
              <div key={x.id}><dt className="font-display text-xl font-bold">{x.suffix ? `C${x.suffix}, ${typeLabel(x, locale)}` : `C, ${typeLabel(x, locale)}`}</dt><dd className="mt-1 leading-relaxed text-ink/80">{typeDescription(x.id, locale)}</dd></div>
            ))}
          </dl>
        </section>
        <DownloadCta locale={locale} title={tr ? "Tüm kütüphane cebinde" : "The whole library in your pocket"} text={tr ? "Akorların tamamı uygulamada çevrimdışı açılır. Provada, sahnede, internetin çekmediği yerde." : "Every chord opens offline in the app: at rehearsal, on stage, wherever the signal gives up."} />
      </main>
    </PageLayout>
  );
}

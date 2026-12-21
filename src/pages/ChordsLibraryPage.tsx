import { ChordBox } from "../components/chords/ChordBox";
import { ChordFinder } from "../components/chords/ChordFinder";
import { MiniChord } from "../components/chords/MiniChord";
import { Progressions } from "../components/chords/Progressions";
import { DownloadCta } from "../components/DownloadCta";
import { Faq } from "../components/Faq";
import { PageLayout } from "../components/layout/PageLayout";
import { SEOHead } from "../components/SEOHead";
import { HUB } from "../content/hub";
import { findChord, type Locale } from "../data/chords/catalog";
import { voicingsFor } from "../data/chords/voicings";
import { chordsHubSeo } from "../seo/chordSeo";

const POPULAR = ["c-major", "g-major", "d-major", "a-minor", "e-minor", "f-major", "b-minor", "a-major", "e-major", "d-minor", "g-7", "c-maj7"];

export function ChordsLibraryPage({ locale }: { locale: Locale }) {
  const c = HUB[locale];
  const g = (s: string) => findChord("guitar", s)!;
  return (
    <PageLayout locale={locale}>
      <SEOHead meta={chordsHubSeo(locale)} />
      <main id="main-content">
        <section className="bg-teal pb-12 pt-24 lg:min-h-[100svh] lg:pb-8 lg:pt-[max(6.5rem,calc(50svh-17rem))]">
          <div className="wrap">
            <ChordFinder locale={locale} lead={c.lead}>
              <h1 className="h-hero">{c.h1}</h1>
              <p className="mb-3 mt-3 hidden max-w-xl text-lg leading-relaxed sm:block">{c.lead}</p>
            </ChordFinder>
          </div>
        </section>
        <section className="wrap py-16 lg:py-16">
          <h2 className="h-sec mb-8">{c.popular}</h2>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">{POPULAR.map((s) => <MiniChord key={s} entry={g(s)} locale={locale} />)}</div>
        </section>
        <section className="bg-ink py-16 text-white lg:py-16">
          <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,23.75rem)_1fr] lg:gap-16">
            <div data-rv className="mx-auto w-full max-w-[17rem] rounded-[2rem] bg-white p-6 lg:max-w-none lg:p-8"><ChordBox instrument="guitar" voicing={voicingsFor(g("b-minor"))[0]} title="Bm" /></div>
            <div>
              <h2 className="h-sec">{c.read}</h2>
              <p className="mb-8 mt-4 max-w-xl text-lg text-white/80">{c.readLead}</p>
              <dl className="divide-y divide-white/15 border-y border-white/15">{c.legend.map(([a, b]) => <div key={a} className="grid gap-1 py-4 sm:grid-cols-[13.125rem_1fr]"><dt className="font-display text-lg font-bold">{a}</dt><dd className="text-white/80">{b}</dd></div>)}</dl>
            </div>
          </div>
        </section>
        <section className="wrap py-16 lg:py-16">
          <h2 className="h-sec">{c.order}</h2>
          <p className="mb-10 mt-4 max-w-2xl text-lg text-ink/80">{c.orderLead}</p>
          <ol className="space-y-10">
            {c.steps.map(([n, p, list]) => (
              <li key={n} data-rv className="grid gap-5 border-t border-ink/15 pt-8 lg:grid-cols-[1fr_2fr]">
                <div className="flex gap-5"><span className="font-display text-4xl font-extrabold leading-none text-primary">{n}</span><p className="max-w-xs text-lg">{p}</p></div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">{list.map((s) => <MiniChord key={s} entry={g(s)} locale={locale} />)}</div>
              </li>
            ))}
          </ol>
        </section>
        <section className="bg-[#EFEAFB] py-16 lg:py-16">
          <div className="wrap">
            <h2 className="h-sec mb-8">{locale === "tr" ? "Dört akorla şarkı kur" : "Build a song from four chords"}</h2>
            <Progressions entry={g("g-major")} locale={locale} />
          </div>
        </section>
        <Faq title={c.faqTitle} items={c.faq} />
        <DownloadCta locale={locale} title={c.ctaT} text={c.ctaP} />
      </main>
    </PageLayout>
  );
}

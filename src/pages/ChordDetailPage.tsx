import { useParams } from "react-router-dom";
import { Breadcrumbs, InstrumentTabs } from "../components/chords/ChordUI";
import { ChordBox } from "../components/chords/ChordBox";
import { RootKeys, TypeList } from "../components/chords/ChordPicker";
import { MiniChord } from "../components/chords/MiniChord";
import { Progressions } from "../components/chords/Progressions";
import { VoicingPlayer } from "../components/chords/VoicingPlayer";
import { DownloadCta } from "../components/DownloadCta";
import { Faq } from "../components/Faq";
import { PageLayout } from "../components/layout/PageLayout";
import { Rings } from "../components/Phone";
import { SEOHead } from "../components/SEOHead";
import { chordPath } from "../constants/chordRoutes";
import { findChord, instrumentBySlug, instrumentName, relatedChordsInKey, sameTypeOtherRoots, type Locale } from "../data/chords/catalog";
import { CHORD_TYPES, NOTE_SEQUENCE, SOLFEGE } from "../data/chords/theory";
import { voicingsFor } from "../data/chords/voicings";
import { describeVoicing, instrumentLabel } from "../seo/chordCopy";
import { chordDetailBundle } from "../seo/chordSeo";
import { ChordNotFound } from "./ChordNotFound";

const T = {
  en: { root: "Change root", type: "Change type", all: "Every position, finger by finger", pos: "Position", fret: "from fret", open: "open strings", barre: "barre", how: "How to play it", theory: "Why it sounds that way", faq: "Questions about this chord", degrees: "Degrees", also: "Also written", song: "Put it in a song", songP: "Three common ways to use this chord. Play the progression, then switch along with it.", rel: "More chords on" },
  tr: { root: "Kök sesi değiştir", type: "Tipi değiştir", all: "Tüm pozisyonlar, parmak parmak", pos: "Pozisyon", fret: "başlangıç perdesi", open: "boş telli", barre: "bare", how: "Nasıl çalınır", theory: "Neden böyle tınlar", faq: "Bu akorla ilgili sorular", degrees: "Dereceler", also: "Diğer yazımı", song: "Şarkıda kullan", songP: "Bu akorun en sık geçtiği yürüyüşler. Dinle, sonra onunla birlikte geçişleri çal.", rel: "Aynı kökten akorlar:" },
};

export function ChordDetailPage({ locale }: { locale: Locale }) {
  const { instrument: instSlug = "", chord = "" } = useParams();
  const instrument = instrumentBySlug(instSlug, locale);
  const entry = instrument ? findChord(instrument.id, chord) : null;
  if (!instrument || !entry) return <ChordNotFound locale={locale} />;

  const t = T[locale];
  const tr = locale === "tr";
  const voicings = voicingsFor(entry);
  const { copy, meta } = chordDetailBundle(entry, locale, voicings);
  const inst = instrumentLabel(entry.instrument, locale);
  const roots = [entry, ...sameTypeOtherRoots(entry)].sort((a, b) => NOTE_SEQUENCE.indexOf(a.root as "C") - NOTE_SEQUENCE.indexOf(b.root as "C"));
  const types = CHORD_TYPES.map((x) => findChord(entry.instrument, `${entry.slug.slice(0, -entry.type.slug.length)}${x.slug}`)).filter((c) => c !== null);
  const piano = entry.instrument === "piano";

  return (
    <PageLayout locale={locale}>
      <SEOHead meta={meta} />
      <main id="main-content">
        <section className="relative overflow-hidden bg-teal pb-12 pt-24 lg:min-h-[100svh] lg:pb-8 lg:pt-[max(6.5rem,calc(50svh-17rem))]">
          <Rings className="left-[78%] top-1/2" />
          <div className="wrap relative grid items-start gap-3 lg:grid-cols-[1fr_minmax(0,22rem)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-4">
            <div className="min-w-0">
              <Breadcrumbs instrument={instrument} chord={entry} locale={locale} />
              <h1 className="mb-3 font-extrabold leading-[1.02] tracking-[-0.03em] text-[1.6rem] sm:text-[clamp(2rem,3.2vw,2.9rem)]">{copy.h1}</h1>
              <ul className="mb-3 hidden sm:flex flex-wrap gap-2">
                {entry.notes.map((n, i) => (
                  <li key={n} className="flex items-baseline gap-2 rounded-lg bg-white px-3 py-1.5 font-display text-lg font-extrabold">
                    {n}<small className="text-xs font-bold text-ink/70">{tr ? SOLFEGE[n] ?? "" : entry.type.degrees[i]}</small>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:row-span-2"><VoicingPlayer entry={entry} locale={locale}>{!piano && <p className="whitespace-nowrap text-center font-bold text-ink/70 sm:hidden">{entry.notes.join("  ")}</p>}</VoicingPlayer></div>
            <div className="flex min-w-0 flex-col gap-3 lg:gap-4">
              <div className="order-1 lg:order-none"><InstrumentTabs instrument={instrument} chord={entry} locale={locale} /></div>
              <RootKeys root={entry.root} pick={(r) => ({ to: chordPath(roots.find((c) => c.root === r) ?? entry, instrument, locale) })} locale={locale} label={t.root} />
              <TypeList chords={types} current={entry.type.id} pick={(c) => ({ to: chordPath(c, instrument, locale) })} locale={locale} label={t.type} />
              <p className="order-1 max-w-[34rem] text-lg leading-relaxed">{copy.intro}</p>
            </div>
          </div>
        </section>

        {!piano && (
          <section className="wrap py-16 lg:py-16">
            <h2 className="h-sec mb-8">{t.all}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {voicings.map((v, i) => v.kind === "fret" && (
                <figure key={v.id} data-rv className="flex flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/10">
                  <figcaption className="mb-3 flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl font-extrabold">{t.pos} {i + 1}</span>
                    <span className="text-sm font-semibold text-ink/70">{[v.isBarre && t.barre, v.hasOpenStrings ? t.open : v.chordFret && `${t.fret} ${v.chordFret}`].filter(Boolean).join(", ")}</span>
                  </figcaption>
                  <div className="mx-auto w-full max-w-[14.375rem]">
                    <ChordBox instrument={entry.instrument} voicing={v} title={tr ? `${entry.name} akoru ${inst} şeması, ${t.pos} ${i + 1}` : `${entry.name} chord diagram for ${inst}, ${t.pos} ${i + 1}`} />
                  </div>
                  <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-[0.9375rem] text-ink/80">
                    {describeVoicing(v, entry.instrument, locale).map((l) => <li key={l}>{l}</li>)}
                  </ul>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className={`wrap grid gap-10 pb-16 lg:grid-cols-2 lg:gap-16 lg:pb-16 ${piano ? "pt-16 lg:pt-16" : ""}`}>
          <div><h2 className="mb-4 text-3xl font-extrabold tracking-tight">{t.how}</h2><p className="text-[1.0625rem] leading-relaxed text-ink/80">{copy.howToPlay}</p></div>
          <div>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight">{t.theory}</h2>
            <p className="text-[1.0625rem] leading-relaxed text-ink/80">{copy.theory}</p>
            <p className="mt-4 font-bold">{t.degrees}: {entry.type.degrees.join(" – ")}{entry.altName && <span className="ml-5">{t.also}: {entry.altName}</span>}</p>
          </div>
        </section>

        <section className="bg-[#EFEAFB] py-16 lg:py-16">
          <div className="wrap">
            <h2 className="h-sec">{t.song}</h2>
            <p className="mb-8 mt-3 max-w-2xl text-lg text-ink/80">{t.songP}</p>
            <Progressions entry={entry} locale={locale} />
          </div>
        </section>

        <Faq title={t.faq} items={copy.faq} />

        <section className="wrap pb-20">
          <h2 className="mb-6 text-3xl font-extrabold tracking-tight">{tr ? `${t.rel} ${SOLFEGE[entry.root]} (${entry.root})` : `${t.rel} ${entry.root}`}</h2>
          <div className={`grid ${piano ? "gap-3 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6"}`}>
            {relatedChordsInKey(entry, piano ? 4 : 6).map((c) => <MiniChord key={c.slug} entry={c} locale={locale} />)}
          </div>
        </section>

        <DownloadCta locale={locale} title={tr ? `${entry.name} akorunu telefonunda çalış` : `Practise ${entry.name} on your phone`} text={tr ? `${instrumentName(instrument, locale)} akorlarının tamamı çevrimdışı açılır. Akort aleti ve metronom da aynı uygulamada.` : `Every ${inst} chord opens offline, with a tuner and metronome in the same app.`} />
      </main>
    </PageLayout>
  );
}

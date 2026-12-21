import en from "../content/privacy.en.json";
import tr from "../content/privacy.tr.json";
import { SEOHead } from "../components/SEOHead";
import type { Locale } from "../data/chords/catalog";
import { privacySeo } from "../seo/pageSeo";
import { PageLayout } from "../components/layout/PageLayout";
import { Container } from "../components/ui/Container";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = locale === "tr" ? tr : en;
  return (
    <PageLayout locale={locale}>
      <SEOHead meta={privacySeo(locale)} />
      <main id="main-content" className="flex-grow relative">
        <header className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-white border-b border-neutral-200">
          <Container>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 tracking-tight">
                {copy.title}
              </h1>
              <p className="text-sm text-neutral-600 mb-6">
                {copy.lastUpdated}
              </p>
              <p className="text-lg text-neutral-600  mb-4">
                {copy.intro}
              </p>
              <p className="text-lg text-neutral-600 ">
                {copy.intro2}
              </p>
            </div>
          </Container>
        </header>

        <Container className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto space-y-14">
            {/* Studio Tools in One Place */}
            <section className="scroll-mt-32" id="studio-tools">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.studioToolsTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.studioToolsIntro}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-600 mb-4">
                <li>{copy.studioToolsTuner}</li>
                <li>{copy.studioToolsMetronome}</li>
                <li>{copy.studioToolsChords}</li>
                <li>{copy.studioToolsRepertoire}</li>
              </ul>
              <p className="text-neutral-600 leading-relaxed">
                {copy.studioToolsOutro}
              </p>
            </section>

            {/* Precision Tuner */}
            <section className="scroll-mt-32" id="tuner">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.tunerTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.tunerIntro}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-600 mb-4">
                <li>{copy.tunerBullet1}</li>
                <li>{copy.tunerBullet2}</li>
                <li>{copy.tunerBullet3}</li>
              </ul>
              <p className="text-neutral-600 leading-relaxed">
                {copy.tunerOutro}
              </p>
            </section>

            {/* Professional Metronome */}
            <section className="scroll-mt-32" id="metronome">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.metronomeTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.metronomeIntro}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-600 mb-4">
                <li>{copy.metronomeBullet1}</li>
                <li>{copy.metronomeBullet2}</li>
                <li>{copy.metronomeBullet3}</li>
                <li>{copy.metronomeBullet4}</li>
                <li>{copy.metronomeBullet5}</li>
              </ul>
              <p className="text-neutral-600 leading-relaxed">
                {copy.metronomeOutro}
              </p>
            </section>

            {/* Advanced Chord Library */}
            <section className="scroll-mt-32" id="chord-library">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.chordLibraryTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.chordLibraryIntro}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-600 mb-4">
                <li>{copy.chordLibraryBullet1}</li>
                <li>{copy.chordLibraryBullet2}</li>
                <li>{copy.chordLibraryBullet3}</li>
                <li>{copy.chordLibraryBullet4}</li>
              </ul>
              <p className="text-neutral-600 leading-relaxed">
                {copy.chordLibraryOutro}
              </p>
            </section>

            {/* Repertoire Management */}
            <section className="scroll-mt-32" id="repertoire">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.repertoireTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.repertoireIntro}
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-600 mb-4">
                <li>{copy.repertoireBullet1}</li>
                <li>{copy.repertoireBullet2}</li>
                <li>{copy.repertoireBullet3}</li>
                <li>{copy.repertoireBullet4}</li>
              </ul>
              <p className="text-neutral-600 leading-relaxed">
                {copy.repertoireOutro}
              </p>
            </section>

            {/* Personalized Experience */}
            <section className="scroll-mt-32" id="personalized">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.personalizedTitle}
              </h2>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-600">
                <li>{copy.personalizedBullet1}</li>
                <li>{copy.personalizedBullet2}</li>
                <li>{copy.personalizedBullet3}</li>
              </ul>
            </section>

            {/* Privacy & Advertising */}
            <section className="scroll-mt-32" id="privacy-advertising">
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.privacySectionTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.privacyP1}
              </p>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.privacyP2}
              </p>
              <p className="text-neutral-600 leading-relaxed">
                {copy.privacyP3}
              </p>
            </section>

            {/* Closing */}
            <section className="scroll-mt-32 pt-8 border-t border-neutral-200" id="contact">
              <p className="text-neutral-600 leading-relaxed mb-6">
                {copy.closing}
              </p>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                {copy.contactTitle}
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {copy.contactBody}
              </p>
              <a
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/90 transition-colors"
                href={`mailto:${copy.contactEmail}`}
              >
                {copy.contactEmail}
              </a>
            </section>
          </div>
        </Container>
      </main>
    </PageLayout>
  );
}

import { Link } from "react-router-dom";
import { DownloadCta } from "../components/DownloadCta";
import { Faq } from "../components/Faq";
import { PageLayout } from "../components/layout/PageLayout";
import { Phone, Rings } from "../components/Phone";
import { SEOHead } from "../components/SEOHead";
import { StoreBadges } from "../components/StoreBadges";
import { MetronomeTool } from "../components/tools/MetronomeTool";
import { RecorderTool } from "../components/tools/RecorderTool";
import { TransposeTool } from "../components/tools/TransposeTool";
import { TunerTool } from "../components/tools/TunerTool";
import { Icon } from "../components/ui/Icon";
import { NAV_KEYS, navPath } from "../constants/routes";
import { NAV, TONE } from "../content/common";
import { FEATURES, type FeatureKey } from "../content/features";
import type { Locale } from "../data/chords/catalog";
import { featureSeo } from "../seo/pageSeo";

const TOOL = { tuner: TunerTool, metronome: MetronomeTool, repertoire: TransposeTool, recorder: RecorderTool };

export function FeaturePage({ id, locale }: { id: FeatureKey; locale: Locale }) {
  const c = FEATURES[id][locale];
  const Tool = TOOL[id];
  const wide = id === "repertoire" || id === "tuner";
  const dark = id === "tuner" || id === "recorder";
  return (
    <PageLayout locale={locale}>
      <SEOHead meta={featureSeo(id, locale)} />
      <main id="main-content">
        <section className={`${TONE[id]} relative overflow-hidden`}>
          <Rings className="left-1/2 top-[78%] lg:left-[74%] lg:top-[56%]" size={380} />
          <div className="wrap relative grid items-center gap-12 pt-32 sm:pt-40 lg:min-h-[100svh] lg:grid-cols-[1.15fr_1fr] lg:pb-8 lg:pt-24">
            <div className="lg:py-20">
              <h1 className="h-hero">{c.h1}</h1>
              <p className="mb-8 mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">{c.lead}</p>
              <a href="#tool" className={`btn mb-5 !min-h-[3.5rem] text-lg ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}><Icon name={id} />{c.try}</a>
              <StoreBadges locale={locale} />
            </div>
            <Phone {...(id === "metronome" ? { image: "/media/metronome-idle.webp" } : { video: id })} label={c.alt} className="mx-auto mb-12 w-[min(64vw,16.25rem)] lg:mb-0 lg:w-[min(20rem,33svh)]" />
          </div>
        </section>

        <section id="tool" className={`wrap grid gap-8 py-20 lg:py-16 ${wide ? "" : "items-center lg:grid-cols-[1fr_1.15fr] lg:gap-16"}`}>
          <div className="max-w-2xl">
            <h2 className="h-sec">{c.toolTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">{c.toolLead}</p>
          </div>
          <Tool locale={locale} />
        </section>

        <section className="wrap py-20 lg:py-16">
          <h2 className="h-sec mb-10" data-rv>{c.howTitle}</h2>
          <ol className="grid gap-x-10 gap-y-9 md:grid-cols-2">
            {c.steps.map(([a, b], i) => (
              <li key={a} data-rv className="flex gap-5 border-t-2 border-ink pt-5">
                <span className="w-10 flex-none font-display text-5xl font-extrabold leading-none text-primary">{i + 1}</span>
                <div><h3 className="text-2xl font-bold">{a}</h3><p className="mt-2 text-[1.0625rem] leading-relaxed text-ink/80">{b}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${TONE[id]} py-20 lg:py-16`}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div><h2 className="h-sec lg:sticky lg:top-32">{c.appTitle}</h2></div>
            <dl className={`divide-y ${dark ? "divide-white/25" : "divide-ink/25"}`}>
              {c.points.map(([a, b]) => <div key={a} data-rv className="grid gap-2 py-6 sm:grid-cols-[1fr_1.3fr] sm:gap-8"><dt className="font-display text-2xl font-bold leading-tight">{a}</dt><dd className="text-lg leading-relaxed">{b}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="wrap py-20 lg:py-16">
          <h2 className="h-sec">{c.tableTitle}</h2>
          <p className="mb-8 mt-3 text-lg text-ink/80">{c.tableLead}</p>
          <div className="overflow-x-auto rounded-3xl bg-white ring-1 ring-ink/10">
            <table className="w-full min-w-[35rem] text-left">
              <thead className="bg-ink text-white"><tr>{c.head.map((h) => <th key={h} scope="col" className="px-6 py-4 font-display text-lg font-bold">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-ink/10">{c.rows.map((r) => <tr key={r[0]}>{r.map((x, i) => i ? <td key={i} className="px-6 py-4 tabular-nums">{x}</td> : <th key={i} scope="row" className="px-6 py-4 font-bold">{x}</th>)}</tr>)}</tbody>
            </table>
          </div>
        </section>

        <div className="bg-[#EFEAFB]"><Faq title={c.faqTitle} items={c.faq} /></div>

        <nav aria-label={locale === "tr" ? "Diğer araçlar" : "Other tools"} className="wrap grid grid-cols-2 gap-3 py-16 lg:grid-cols-4">
          {NAV_KEYS.filter((k) => k !== id).map((k) => (
            <Link key={k} to={navPath(k, locale)} className={`${TONE[k]} flex h-40 flex-col justify-between rounded-3xl p-5 font-display text-2xl font-extrabold transition hover:-translate-y-1 sm:h-52 sm:p-6 sm:text-3xl`}>
              <Icon name={k} className="h-8 w-8" />{NAV[locale][k]}
            </Link>
          ))}
        </nav>
        <DownloadCta locale={locale} title={c.ctaTitle} text={c.ctaText} />
      </main>
    </PageLayout>
  );
}

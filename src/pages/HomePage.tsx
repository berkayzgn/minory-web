import { Link } from "react-router-dom";
import { ChordFinder } from "../components/chords/ChordFinder";
import { DownloadCta } from "../components/DownloadCta";
import { Faq } from "../components/Faq";
import { PageLayout } from "../components/layout/PageLayout";
import { LoopVideo, Phone, Rings } from "../components/Phone";
import { SEOHead } from "../components/SEOHead";
import { StoreBadges } from "../components/StoreBadges";
import { ToolBars } from "../components/ToolBars";
import { Strings } from "../components/Strings";
import { Icon } from "../components/ui/Icon";
import { chordsHubPath } from "../constants/chordRoutes";
import { navPath } from "../constants/routes";
import { TONE } from "../content/common";
import { FEATURES } from "../content/features";
import { HOME } from "../content/home";
import type { Locale } from "../data/chords/catalog";
import { homeSeo } from "../seo/pageSeo";

export function HomePage({ locale }: { locale: Locale }) {
  const c = HOME[locale];
  return (
    <PageLayout locale={locale}>
      <SEOHead meta={homeSeo(locale)} />
      <main id="main-content">
        <section className="flex flex-col overflow-hidden lg:h-[100svh] lg:min-h-[36rem]">
          <div className="wrap flex flex-col gap-6 pb-9 pt-28 lg:flex-row lg:items-end lg:justify-between lg:pb-8 lg:pt-28">
            <div>
              <h1 className="h-hero">{c.h1}</h1>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/80">{c.lead}</p>
            </div>
            <StoreBadges locale={locale} className="flex-none" />
          </div>
          <ToolBars locale={locale} />
        </section>

        <section id="chords" className="bg-teal py-20 lg:py-16">
          <div className="wrap">
            <h2 className="h-sec">{c.finderT}</h2>
            <p className="mb-10 mt-4 max-w-2xl text-lg">{c.finderP}</p>
            <ChordFinder locale={locale} />
            <Link to={chordsHubPath(locale)} className="mt-8 inline-flex min-h-[2.75rem] items-center gap-2 text-lg font-bold underline underline-offset-4">{locale === "tr" ? "Akor kütüphanesinin tamamı" : "The whole chord library"}<Icon name="arrow" /></Link>
          </div>
        </section>

        <section className="bg-ink py-20 text-white lg:py-16">
          <div className="wrap">
            <h2 className="h-sec">{c.stringsT}</h2>
            <p className="mb-10 mt-4 max-w-xl text-lg text-white/80">{c.stringsP}</p>
            <Strings locale={locale} />
          </div>
        </section>

        {/* Masaüstünde paneller üst üste yapışır, her araç bir öncekinin üstüne kayar */}
        <div className="bg-ink">
          {c.panels.map((p) => (
            <section key={p.key} className={`${TONE[p.key]} overflow-hidden rounded-t-[2.5rem] lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[40rem] ${p.key === "recorder" ? "!bg-[#2A2A31]" : ""}`}>
              <div className="wrap relative grid h-full items-center gap-10 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
                <Rings className="left-1/2 top-[80%] lg:left-[76%] lg:top-[58%]" size={360} />
                <div className="relative">
                  <h2 className="font-extrabold leading-[1] tracking-[-0.035em] text-[clamp(2.1rem,4vw,3.5rem)]">{p.title}</h2>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed sm:text-xl">{p.text}</p>
                  <ul className="my-7 space-y-2.5 text-lg font-bold">{p.facts.map((f) => <li key={f} className="flex items-center gap-3"><span className="h-2.5 w-2.5 flex-none rounded-full bg-current" />{f}</li>)}</ul>
                  <Link to={navPath(p.key, locale)} className={`btn !min-h-[3.375rem] text-lg ${p.key === "tuner" || p.key === "recorder" ? "bg-white text-ink" : "bg-ink text-white"}`}>{p.cta}<Icon name="arrow" /></Link>
                </div>
                <Phone video={p.key} label={FEATURES[p.key][locale].alt} className="mx-auto mb-12 w-[min(64vw,16.25rem)] lg:mb-0 lg:w-[min(19.375rem,36svh)]" />
              </div>
            </section>
          ))}
        </div>

        <section className="relative bg-paper py-20 lg:py-16">
          <div className="wrap">
            <h2 className="h-sec mb-8" data-rv>{c.reelT}</h2>
            <div data-rv className="aspect-video overflow-hidden rounded-[1.5rem] bg-primary shadow-float sm:rounded-[2.5rem]"><LoopVideo name={`reel-${locale}`} label={c.reelAlt} className="h-full w-full object-cover" /></div>
          </div>
        </section>

        <section className="relative bg-[#EFEAFB] py-20 lg:py-16">
          <div className="wrap">
            <h2 className="h-sec" data-rv>{c.dayT}</h2>
            <p className="mb-10 mt-4 max-w-xl text-lg text-ink/80">{c.dayP}</p>
            <ol className="flex flex-col gap-2 lg:h-[20.625rem] lg:flex-row">
              {c.day.map(([time, a, b, k]) => (
                <li key={a} data-rv style={{ flexGrow: Math.max(4.6, parseInt(time)) }} className="lg:basis-0">
                  <Link to={navPath(k, locale)} className={`${TONE[k]} flex h-full items-start gap-5 rounded-[1.75rem] p-5 transition hover:-translate-y-1 lg:flex-col lg:gap-0 lg:p-6`}>
                    <span className="w-[5.25rem] flex-none whitespace-nowrap font-display text-3xl font-extrabold tracking-tight">{time}</span>
                    <span className="lg:mt-auto"><span className="block font-display text-2xl font-bold leading-tight">{a}</span><span className="mt-1.5 block leading-snug">{b}</span></span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="relative bg-paper"><Faq title={c.faqT} items={c.faq} /></div>
        <div className="relative"><DownloadCta locale={locale} title={c.ctaT} text={c.ctaP} /></div>
      </main>
    </PageLayout>
  );
}

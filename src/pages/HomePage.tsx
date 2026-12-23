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
        <section className="flex min-h-[calc(100svh-var(--band))] flex-col overflow-hidden lg:h-[100svh] lg:min-h-[36rem]">
          <div className="wrap flex flex-col gap-5 pb-7 pt-24 lg:flex-row lg:items-end lg:justify-between lg:pb-8 lg:pt-28">
            <div>
              <h1 className="h-hero">{c.h1}</h1>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/80">{c.lead}</p>
            </div>
            <StoreBadges locale={locale} className="flex-none" />
          </div>
          {/* Mobilde tek telefon: uygulamanın ana ekranından başlayıp bütün araçları gezer */}
          <div className="flex flex-1 items-center pb-7 lg:hidden">
            <Phone video="tour" label={c.lead} className="mx-auto w-[clamp(9.5rem,calc((100svh-22rem-var(--band))*0.47),17rem)]" />
          </div>
          <ToolBars locale={locale} />
        </section>

        <section id="chords" className="bg-teal py-14 lg:py-16">
          <div className="wrap">
            <h2 className="h-sec">{c.finderT}</h2>
            <p className="mb-5 mt-3 max-w-2xl text-lg lg:mb-10 lg:mt-4">{c.finderP}</p>
            <ChordFinder locale={locale} simple />
            <Link to={chordsHubPath(locale)} className="btn mt-6 w-full bg-ink text-white hover:bg-deep sm:w-auto lg:mt-8">{locale === "tr" ? "Bütün akorlara bak" : "See every chord"}<Icon name="arrow" /></Link>
          </div>
        </section>

        <section className="hidden bg-ink py-16 text-white lg:block">
          <div className="wrap">
            <h2 className="h-sec">{c.stringsT}</h2>
            <p className="mb-10 mt-4 max-w-xl text-lg text-white/80">{c.stringsP}</p>
            <Strings locale={locale} />
          </div>
        </section>

        {/* Paneller üst üste yapışır, her araç bir öncekinin üstüne kayar. Mobilde telefon
            alttan taşar; lvh, adres çubuğu gizlenince altta boşluk kalmasın diye */}
        <div className="bg-teal lg:bg-ink">
          {c.panels.map((p) => (
            <section key={p.key} className={`${TONE[p.key]} sticky top-0 h-[100lvh] min-h-[34rem] overflow-hidden rounded-t-[2rem] lg:h-[100svh] lg:rounded-t-[2.5rem] lg:min-h-[40rem] ${p.key === "recorder" ? "!bg-[#2A2A31]" : ""}`}>
              <div className="wrap relative flex h-full flex-col gap-7 pt-24 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10 lg:pt-20">
                <Rings className="left-1/2 top-[80%] lg:left-[76%] lg:top-[58%]" size={360} />
                <div className="relative">
                  <h2 className="font-extrabold leading-[1] tracking-[-0.035em] text-[clamp(2.1rem,4vw,3.5rem)]">{p.title}</h2>
                  <p className="mb-5 mt-3 max-w-lg text-[1.0625rem] leading-relaxed sm:text-xl lg:mb-0 lg:mt-5">{p.text}</p>
                  <ul className="my-7 hidden space-y-2.5 text-lg font-bold lg:block">{p.facts.map((f) => <li key={f} className="flex items-center gap-3"><span className="h-2.5 w-2.5 flex-none rounded-full bg-current" />{f}</li>)}</ul>
                  <Link to={navPath(p.key, locale)} className={`btn !min-h-[3.375rem] text-lg ${p.key === "tuner" || p.key === "recorder" ? "bg-white text-ink" : "bg-ink text-white"}`}>{p.cta}<Icon name="arrow" /></Link>
                </div>
                <Phone video={p.key} label={FEATURES[p.key][locale].alt} className="mx-auto w-[min(70vw,18rem)] flex-none lg:mb-0 lg:w-[min(19.375rem,36svh)]" />
              </div>
            </section>
          ))}
        </div>

        <section className="relative hidden bg-paper py-16 lg:block">
          <div className="wrap">
            <h2 className="h-sec mb-8" data-rv>{c.reelT}</h2>
            <div data-rv className="aspect-video overflow-hidden rounded-[1.5rem] bg-primary shadow-float sm:rounded-[2.5rem]"><LoopVideo name={`reel-${locale}`} label={c.reelAlt} className="h-full w-full object-cover" /></div>
          </div>
        </section>

        <section className="relative hidden bg-[#EFEAFB] py-16 lg:block">
          <div className="wrap">
            <h2 className="h-sec" data-rv>{c.dayT}</h2>
            <p className="mb-10 mt-4 max-w-xl text-lg text-ink/80">{c.dayP}</p>
            <ol className="flex h-[20.625rem] gap-2">
              {c.day.map(([time, a, b, k]) => (
                <li key={a} data-rv style={{ flexGrow: Math.max(4.6, parseInt(time)) }} className="basis-0">
                  <Link to={navPath(k, locale)} className={`${TONE[k]} flex h-full flex-col items-start rounded-[1.75rem] p-6 transition hover:-translate-y-1`}>
                    <span className="w-[5.25rem] flex-none whitespace-nowrap font-display text-3xl font-extrabold tracking-tight">{time}</span>
                    <span className="mt-auto"><span className="block font-display text-2xl font-bold leading-tight">{a}</span><span className="mt-1.5 block leading-snug">{b}</span></span>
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

import type { Locale } from "../data/chords/catalog";
import { StoreBadges } from "./StoreBadges";

export function DownloadCta({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  return (
    <section className="overflow-hidden bg-primary text-white">
      <div className="wrap relative grid items-center gap-10 py-16 md:min-h-[23.75rem] md:grid-cols-[1.2fr_1fr] md:py-24">
        <div data-rv>
          <h2 className="h-sec">{title}</h2>
          <p className="mb-8 mt-5 max-w-lg text-lg text-white/90">{text}</p>
          <StoreBadges locale={locale} />
        </div>
        <div className="relative -mb-44 h-[21.25rem] md:mb-0 md:h-auto">
          <img src="/media/vinyl.webp" alt="" loading="lazy" className="spin mx-auto w-[22.5rem] max-w-none md:absolute md:left-4 md:top-1/2 md:-mt-[250px] md:w-[31.25rem]" />
        </div>
      </div>
    </section>
  );
}

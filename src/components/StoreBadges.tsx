import { APP_STORE_BADGE, APP_STORE_URL, GOOGLE_PLAY_BADGE, GOOGLE_PLAY_URL } from "../constants/storeLinks";
import type { Locale } from "../data/chords/catalog";

export function StoreBadges({ locale, className = "" }: { locale: Locale; className?: string }) {
  const tr = locale === "tr";
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      <a href={APP_STORE_URL[locale]} target="_blank" rel="noopener" className="transition hover:-translate-y-0.5">
        <img src={APP_STORE_BADGE} alt={tr ? "App Store'dan indir" : "Download on the App Store"} width={738} height={219} className="rounded-[7px] h-[2.6875rem] sm:h-[3.25rem] w-auto" />
      </a>
      <a href={GOOGLE_PLAY_URL[locale]} target="_blank" rel="noopener" className="transition hover:-translate-y-0.5">
        <img src={GOOGLE_PLAY_BADGE} alt={tr ? "Google Play'den indir" : "Get it on Google Play"} width={564} height={168} className="rounded-[7px] h-[2.6875rem] sm:h-[3.25rem] w-auto" />
      </a>
    </div>
  );
}

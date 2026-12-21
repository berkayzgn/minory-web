import { Link } from "react-router-dom";
import { NAV_KEYS, navPath, type NavKey } from "../constants/routes";
import { NAV, TONE } from "../content/common";
import type { Locale } from "../data/chords/catalog";
import { Phone } from "./Phone";
import { Icon } from "./ui/Icon";

/** Sütun yükseklikleri: ekolayzer çubukları gibi inişli çıkışlı */
const HEIGHT: Record<NavKey, string> = {
  chords: "lg:h-[94%]",
  tuner: "lg:h-[86%]",
  metronome: "lg:h-full",
  repertoire: "lg:h-[90%]",
  recorder: "lg:h-[82%]",
};

/** Telefon, en kısa sütuna (%82) başlığıyla birlikte tam sığacak boyda; hepsi aynı zemine oturur */
const PHONE = "hidden lg:block lg:w-[min(78%,calc((82cqh-6.4rem)*0.472))]";

/**
 * Ana sayfa girişi: beş araç, beş renk. Masaüstünde yan yana sütunlar ve çalışan ekranlar;
 * mobilde ekranın kalanını dolduran, üst üste binmiş kart destesi (yana kaydırma yok).
 */
export function ToolBars({ locale }: { locale: Locale }) {
  return (
    <ul className="flex min-h-0 flex-1 flex-col lg:[container-type:size] lg:flex-row lg:items-end">
      {NAV_KEYS.map((k, i) => (
        <li key={k} className={`-mt-6 flex min-h-[5.25rem] flex-1 flex-col first:mt-0 last:min-h-[4rem] lg:mt-0 lg:min-h-0 ${HEIGHT[k]}`}>
          <Link to={navPath(k, locale)} style={{ animationDelay: `${i * 90}ms` }} className={`bar group flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-t-[1.75rem] focus-visible:-outline-offset-8 active:brightness-95 lg:rounded-t-3xl ${TONE[k]}`}>
            <span className={`flex flex-1 items-center gap-3.5 px-5 font-display text-[1.4rem] font-extrabold lg:flex-none lg:px-6 lg:pb-4 lg:pt-5 lg:text-xl ${i < NAV_KEYS.length - 1 ? "pb-6" : ""}`}>
              <Icon name={k} className="h-6 w-6 lg:hidden" />
              {NAV[locale][k]}
              <Icon name="arrow" className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
            <Phone video={k} label={NAV[locale][k]} className={`${PHONE} mx-auto flex-none transition-transform duration-500 ease-out lg:mb-7 lg:group-hover:-translate-y-2`} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

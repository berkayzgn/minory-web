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
const PHONE = "w-[9.2rem] lg:w-[min(78%,calc((82cqh-6.4rem)*0.472))]";

/** Ana sayfa girişi: beş araç, beş renk, her birinde çalışan ekranı */
export function ToolBars({ locale }: { locale: Locale }) {
  return (
    <ul className="rail !gap-0 !py-0 lg:min-h-0 lg:flex-1 lg:[container-type:size] lg:items-end lg:overflow-visible">
      {NAV_KEYS.map((k, i) => (
        <li key={k} className={`h-[25rem] w-[46vw] min-w-[10.5rem] max-w-[15rem] flex-none lg:w-auto lg:max-w-none lg:flex-1 ${HEIGHT[k]}`}>
          <Link to={navPath(k, locale)} style={{ animationDelay: `${i * 90}ms` }} className={`bar group flex h-full flex-col justify-between overflow-hidden rounded-t-3xl focus-visible:-outline-offset-8 ${TONE[k]}`}>
            <span className="flex items-center justify-between px-5 pb-4 pt-5 font-display text-xl font-extrabold lg:px-6">
              {NAV[locale][k]}
              <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
            <Phone video={k} label={NAV[locale][k]} className={`${PHONE} mx-auto mb-5 flex-none transition-transform duration-500 ease-out lg:mb-7 lg:group-hover:-translate-y-2`} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

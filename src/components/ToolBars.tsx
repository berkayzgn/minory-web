import { Link } from "react-router-dom";
import { NAV_KEYS, navPath, type NavKey } from "../constants/routes";
import { NAV, TONE } from "../content/common";
import type { Locale } from "../data/chords/catalog";
import { Phone } from "./Phone";
import { Icon } from "./ui/Icon";

/** Sütun yükseklikleri: ekolayzer çubukları gibi inişli çıkışlı */
const HEIGHT: Record<NavKey, string> = {
  chords: "h-[94%]",
  tuner: "h-[86%]",
  metronome: "h-full",
  repertoire: "h-[90%]",
  recorder: "h-[82%]",
};

/** Telefon, en kısa sütuna (%82) başlığıyla birlikte tam sığacak boyda; hepsi aynı zemine oturur */
const PHONE = "w-[min(78%,calc((82cqh-6.4rem)*0.472))]";

/** Ana sayfa girişi (masaüstü): beş araç, beş renk, yan yana sütunlar ve çalışan ekranlar */
export function ToolBars({ locale }: { locale: Locale }) {
  return (
    <ul className="hidden min-h-0 flex-1 items-end [container-type:size] lg:flex">
      {NAV_KEYS.map((k, i) => (
        <li key={k} className={`flex min-h-0 flex-1 flex-col ${HEIGHT[k]}`}>
          <Link to={navPath(k, locale)} style={{ animationDelay: `${i * 90}ms` }} className={`bar group flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-t-3xl focus-visible:-outline-offset-8 ${TONE[k]}`}>
            <span className="flex flex-none items-center gap-3.5 px-6 pb-4 pt-5 font-display text-xl font-extrabold">
              {NAV[locale][k]}
              <Icon name="arrow" className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
            <Phone video={k} label={NAV[locale][k]} className={`${PHONE} mx-auto flex-none transition-transform duration-500 ease-out mb-7 group-hover:-translate-y-2`} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

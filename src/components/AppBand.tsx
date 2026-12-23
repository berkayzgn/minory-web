import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../constants/storeLinks";
import type { Locale } from "../data/chords/catalog";
import { Icon } from "./ui/Icon";

export const BAND_KEY = "minory-band";

/**
 * Mobilde sayfanın en üstündeki indirme bandı; kaydırınca yukarıda kalır, menü yerine oturur.
 * Statik HTML'de hep vardır. Cihaza göre bağlantıyı ve kapatılmış hâlini index.html'deki
 * küçük script + index.css belirler, böylece açılışta sayfa zıplamaz.
 */
export function AppBand({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const button = "store-link h-9 flex-none items-center rounded-full bg-white px-4 text-sm font-extrabold text-ink active:scale-[.97]";
  const get = tr ? "İndir" : "Get";
  const close = () => {
    document.documentElement.dataset.band = "off";
    try {
      localStorage.setItem(BAND_KEY, String(Date.now()));
    } catch {
      // Gizli sekmede yazılamayabilir; bu ziyaret için kapalı kalır
    }
  };
  return (
    <aside aria-label={tr ? "Uygulamayı indir" : "Get the app"} className="app-band items-center gap-2.5 bg-ink pl-1 pr-3 text-white sm:px-6">
      <button type="button" onClick={close} aria-label={tr ? "Bandı kapat" : "Dismiss"} className="grid h-11 w-9 flex-none place-items-center text-white/70">
        <Icon name="close" className="h-4 w-4" />
      </button>
      <img src="/icon-192.png" alt="" width={40} height={40} className="h-10 w-10 flex-none rounded-[0.6rem]" />
      <p className="mr-auto min-w-0 leading-tight">
        <span translate="no" className="block truncate text-[0.9375rem] font-extrabold">Minory Studio</span>
        <span className="block truncate text-xs text-white/75">{tr ? "Ücretsiz tuner ve akorlar" : "Free tuner and chords"}</span>
      </p>
      <a href={APP_STORE_URL[locale]} data-store="ios" className={button}>{get}</a>
      <a href={GOOGLE_PLAY_URL[locale]} data-store="android" className={button}>{get}</a>
    </aside>
  );
}

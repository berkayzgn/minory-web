import { Link } from "react-router-dom";
import { chordPath, chordsHubPath, instrumentPath } from "../constants/chordRoutes";
import { NAV_KEYS, navPath, PATHS } from "../constants/routes";
import { NAV } from "../content/common";
import { findChord, INSTRUMENTS, instrumentName, type Locale } from "../data/chords/catalog";
import { StoreBadges } from "./StoreBadges";

const TOP = ["c-major", "g-major", "d-major", "a-minor", "e-minor", "f-major", "b-minor", "g-7"];

export function Footer({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const guitar = INSTRUMENTS[0];
  const link = "inline-block py-1.5 text-white/75 transition-colors hover:text-white";
  const head = "mb-3 font-display text-lg font-bold text-white";
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="wrap relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:py-20">
        <div>
          <p className="font-display text-4xl font-extrabold tracking-tight">Minory Studio</p>
          <p className="mb-6 mt-3 max-w-sm text-white/75">
            {tr ? "Akort aleti, metronom, akor kütüphanesi, repertuvar ve ses kaydedici tek uygulamada." : "Tuner, metronome, chord library, repertoire and recorder in one app."}
          </p>
          <StoreBadges locale={locale} />
        </div>
        <div>
          <h2 className={head}>{tr ? "Araçlar" : "Tools"}</h2>
          <ul>{NAV_KEYS.map((k) => <li key={k}><Link className={link} to={navPath(k, locale)}>{NAV[locale][k]}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className={head}><Link to={chordsHubPath(locale)}>{tr ? "Akorlar" : "Chords"}</Link></h2>
          <ul>
            {INSTRUMENTS.map((i) => <li key={i.id}><Link className={link} to={instrumentPath(i, locale)}>{instrumentName(i, locale)} {tr ? "akorları" : "chords"}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className={head}>{tr ? "Çok aranan akorlar" : "Popular chords"}</h2>
          <ul className="grid grid-cols-2 gap-x-4">
            {TOP.map((s) => {
              const c = findChord("guitar", s);
              return c && <li key={s}><Link className={link} to={chordPath(c, guitar, locale)}>{c.name}{tr ? " akoru" : " chord"}</Link></li>;
            })}
          </ul>
        </div>
      </div>
      <div className="wrap relative flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-white/15 py-6 text-sm">
        <span className="mr-auto text-white/60">© 2026 Minory Studio</span>
        <a className={link} href="/sounds/LICENSE.txt" target="_blank" rel="noopener">{tr ? "Ses kaynakları" : "Sound credits"}</a>
        <Link className={link} to={PATHS.privacy[locale]}>{tr ? "Gizlilik politikası" : "Privacy policy"}</Link>
        <a className={link} href="mailto:zgn.studio@outlook.com">{tr ? "İletişim" : "Contact"}</a>
        <a className={link} href="https://www.instagram.com/minorystudio" target="_blank" rel="noopener">Instagram</a>
      </div>
    </footer>
  );
}

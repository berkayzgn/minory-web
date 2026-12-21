import { Link } from "react-router-dom";
import { chordsHubPath, instrumentPath } from "../../constants/chordRoutes";
import { findChord, INSTRUMENTS, instrumentName, type ChordEntry, type InstrumentMeta, type Locale } from "../../data/chords/catalog";
import { chordPath } from "../../constants/chordRoutes";
import { InstrumentSwitch } from "./ChordPicker";

export function Breadcrumbs({ instrument, chord, locale }: { instrument: InstrumentMeta; chord?: ChordEntry; locale: Locale }) {
  const link = "underline-offset-4 hover:underline";
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap gap-2 text-sm font-semibold">
        <li><Link className={link} to={chordsHubPath(locale)}>{locale === "tr" ? "Akorlar" : "Chords"}</Link></li>
        <li aria-hidden="true">/</li>
        <li>{chord ? <Link className={link} to={instrumentPath(instrument, locale)}>{instrumentName(instrument, locale)}</Link> : <span aria-current="page">{instrumentName(instrument, locale)}</span>}</li>
        {chord && <><li aria-hidden="true">/</li><li aria-current="page">{chord.name}</li></>}
      </ol>
    </nav>
  );
}

/** Aynı akoru diğer enstrümanda açar; orada yoksa enstrümanın listesine gider */
export function InstrumentTabs({ instrument, chord, locale }: { instrument: InstrumentMeta; chord?: ChordEntry; locale: Locale }) {
  return (
    <InstrumentSwitch
      label={locale === "tr" ? "Enstrüman" : "Instrument"}
      items={INSTRUMENTS.map((x) => {
        const twin = chord && findChord(x.id, chord.slug);
        return { name: instrumentName(x, locale), on: x.id === instrument.id, pick: { to: twin ? chordPath(twin, x, locale) : instrumentPath(x, locale) } };
      })}
    />
  );
}

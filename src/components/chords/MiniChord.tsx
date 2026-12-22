import { Link } from "react-router-dom";
import { chordPath } from "../../constants/chordRoutes";
import { instrumentById, type ChordEntry, type Locale } from "../../data/chords/catalog";
import { SOLFEGE } from "../../data/chords/theory";
import { voicingsFor } from "../../data/chords/voicings";
import { playVoicing, warmVoicing } from "../../lib/chordAudio";
import { typeLabel } from "../../seo/chordCopy";
import { Icon } from "../ui/Icon";
import { ChordBox } from "./ChordBox";

/** Diyagramlı küçük akor kartı: karta basınca sayfası, düğmeye basınca sesi */
export function MiniChord({ entry, locale, active = false }: { entry: ChordEntry; locale: Locale; active?: boolean }) {
  const v = voicingsFor(entry)[0];
  const inst = instrumentById(entry.instrument);
  if (!v || !inst) return null;
  const tr = locale === "tr";
  // Gitar ve ukulele kartları telefonda üçlü sıraya sığacak kadar sade
  const piano = entry.instrument === "piano";
  return (
    <div className={`relative h-full rounded-2xl bg-white text-ink sm:rounded-3xl sm:p-4 ${piano ? "p-4" : "p-2.5"} transition ${active ? "ring-4 ring-primary" : "ring-1 ring-ink/10 hover:ring-2 hover:ring-ink/40"}`}>
      <Link to={chordPath(entry, inst, locale)} className="flex h-full flex-col after:absolute after:inset-0 after:rounded-2xl sm:after:rounded-3xl">
        <span className={`font-display font-extrabold leading-tight sm:text-2xl ${piano ? "text-2xl" : "pr-8 text-xl"}`}>{entry.name}</span>
        <span className={`mb-2 pr-9 text-sm font-semibold text-ink/70 ${piano ? "" : "max-sm:sr-only"}`}>{tr ? `${SOLFEGE[entry.root]} ${typeLabel(entry.type, locale)}` : `${entry.root} ${typeLabel(entry.type, locale)}`}</span>
        <span className="my-auto block"><ChordBox instrument={entry.instrument} voicing={v} compact title={tr ? `${entry.name} akoru şeması` : `${entry.name} chord diagram`} /></span>
      </Link>
      <button type="button" onPointerEnter={() => warmVoicing(entry.instrument, v)} onClick={() => playVoicing(entry.instrument, v)} aria-label={tr ? `${entry.name} akorunu dinle` : `Play ${entry.name}`} className={`absolute z-10 grid h-11 w-11 place-items-center rounded-full sm:right-2.5 sm:top-2.5 sm:bg-primary sm:text-white sm:hover:bg-deep ${piano ? "right-2.5 top-2.5 bg-primary text-white" : "right-0 top-0 text-primary"}`}>
        <Icon name="play" className="h-4 w-4" />
      </button>
    </div>
  );
}

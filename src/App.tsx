import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { LANG_KEY } from "./components/Navbar";
import { CHORDS_ROOT, LOCALES } from "./constants/chordRoutes";
import { PATHS } from "./constants/routes";
import type { FeatureKey } from "./content/features";
import { ChordDetailPage } from "./pages/ChordDetailPage";
import { ChordInstrumentPage } from "./pages/ChordInstrumentPage";
import { ChordsLibraryPage } from "./pages/ChordsLibraryPage";
import { FeaturePage } from "./pages/FeaturePage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPage } from "./pages/PrivacyPage";

const FEATURE_IDS: FeatureKey[] = ["tuner", "metronome", "repertoire", "recorder"];

/** Dilin kaynağı her zaman adrestir: / → en, /tr → tr */
const ROUTES = LOCALES.flatMap((l) => [
  { path: PATHS.home[l], element: <HomePage locale={l} /> },
  { path: PATHS.privacy[l], element: <PrivacyPage locale={l} /> },
  ...FEATURE_IDS.map((id) => ({ path: PATHS[id][l], element: <FeaturePage key={`${id}-${l}`} id={id} locale={l} /> })),
  { path: CHORDS_ROOT[l], element: <ChordsLibraryPage locale={l} /> },
  { path: `${CHORDS_ROOT[l]}/:instrument`, element: <ChordInstrumentPage locale={l} /> },
  { path: `${CHORDS_ROOT[l]}/:instrument/:chord`, element: <ChordDetailPage locale={l} /> },
]);

/** Sayfa geçişlerinde en üste git; akor seçiminde (state.keepScroll) olduğun yerde kal */
function ScrollManager() {
  const { pathname, hash, state } = useLocation();
  const keep = Boolean(state?.keepScroll);
  useEffect(() => {
    if (!hash && !keep) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, keep]);
  return null;
}

/** Daha önce Türkçe'yi seçmiş ziyaretçi ana sayfaya gelirse /tr'ye alınır */
function SavedLanguage() {
  const navigate = useNavigate();
  useEffect(() => {
    if (window.location.pathname === "/" && localStorage.getItem(LANG_KEY) === "tr") navigate("/tr", { replace: true });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Router'sız ağaç: tarayıcıda BrowserRouter, prerender'da StaticRouter sarar */
export function AppTree() {
  return (
    <>
      <ScrollManager />
      <SavedLanguage />
      <Routes>
        {ROUTES.map(({ path, element }) => <Route key={path} path={path} element={element} />)}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppTree /></BrowserRouter>;
}

import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { chordsHubPath } from "../constants/chordRoutes";
import { localeFromPath, PATHS } from "../constants/routes";

export function NotFoundPage() {
  const locale = localeFromPath(useLocation().pathname);
  const tr = locale === "tr";
  useEffect(() => {
    document.title = tr ? "Sayfa bulunamadı | Minory" : "Page not found | Minory";
  }, [tr]);
  return (
    <PageLayout locale={locale}>
      <main id="main-content" className="flex min-h-[85vh] items-center bg-sun pb-20 pt-32">
        <div className="wrap">
          <h1 className="h-hero">{tr ? "Bu sayfa notada yok." : "That page isn't in the score."}</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn bg-ink text-white" to={PATHS.home[locale]}>{tr ? "Ana sayfa" : "Go home"}</Link>
            <Link className="btn bg-white" to={chordsHubPath(locale)}>{tr ? "Akor kütüphanesi" : "Chord library"}</Link>
          </div>
        </div>
      </main>
    </PageLayout>
  );
}

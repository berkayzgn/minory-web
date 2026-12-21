/**
 * Prerender girişi.
 *
 * `scripts/prerender.mjs` build sonrası bu modülü yükleyip her
 * rota için statik HTML üretir. Tarayıcı girişi `main.tsx` ile aynı
 * ağacı render eder, sadece router `StaticRouter` olur.
 */

import { renderToString } from "react-dom/server";
// React Router v7'de StaticRouter ana paketten geliyor (v6'daki /server alt yolu yok)
import { StaticRouter } from "react-router";
import { AppTree } from "./App";
import {
  chordPath,
  chordsHubPath,
  instrumentPath,
  LOCALES,
} from "./constants/chordRoutes";
import {
  chordsForInstrument,
  instrumentById,
  INSTRUMENTS,
  type Locale,
} from "./data/chords/catalog";
import { voicingsFor } from "./data/chords/voicings";
import { PATHS } from "./constants/routes";
import type { FeatureKey } from "./content/features";
import { featureSeo, homeSeo, privacySeo } from "./seo/pageSeo";
import { chordDetailBundle, chordsHubSeo, instrumentSeo } from "./seo/chordSeo";
import { renderHeadTags } from "./seo/renderHead";
import type { SeoMeta } from "./seo/types";

export interface PrerenderPage {
  /** "/chords/guitar/a-minor" */
  url: string;
  locale: Locale;
  meta: SeoMeta;
  /** Sitemap önceliği */
  priority: number;
}

/** Statik HTML üretilecek tüm sayfalar; sitemap de bu listeden çıkar */
export function collectPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = [];

  for (const locale of LOCALES) {
    pages.push({ url: PATHS.home[locale], locale, meta: homeSeo(locale), priority: 1 });
    for (const id of ["tuner", "metronome", "repertoire", "recorder"] as FeatureKey[]) {
      pages.push({ url: PATHS[id][locale], locale, meta: featureSeo(id, locale), priority: 0.9 });
    }
    pages.push({ url: PATHS.privacy[locale], locale, meta: privacySeo(locale), priority: 0.2 });
    pages.push({
      url: chordsHubPath(locale),
      locale,
      meta: chordsHubSeo(locale),
      priority: 0.9,
    });

    for (const instrument of INSTRUMENTS) {
      pages.push({
        url: instrumentPath(instrument, locale),
        locale,
        meta: instrumentSeo(instrument, locale),
        priority: 0.8,
      });

      for (const entry of chordsForInstrument(instrument.id)) {
        const voicings = voicingsFor(entry);
        // Diyagramı olmayan akor sayfası üretme
        if (voicings.length === 0) continue;

        pages.push({
          url: chordPath(entry, instrument, locale),
          locale,
          meta: chordDetailBundle(entry, locale, voicings).meta,
          priority: 0.6,
        });
      }
    }
  }

  return pages;
}

export function headFor(meta: SeoMeta): string {
  return renderHeadTags(meta);
}

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppTree />
    </StaticRouter>,
  );
}

/** Prerender script'inin kontrol amaçlı kullandığı yardımcı */
export { instrumentById };

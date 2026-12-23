import { absoluteUrl, LOCALES } from "../constants/chordRoutes";
import { PATHS, type PageKey } from "../constants/routes";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../constants/storeLinks";
import { FEATURES, type FeatureKey } from "../content/features";
import { HOME } from "../content/home";
import type { Locale } from "../data/chords/catalog";
import { faqJsonLd } from "./chordSeo";
import type { SeoMeta } from "./types";

function page(key: PageKey, locale: Locale, title: string, description: string, jsonLd: SeoMeta["jsonLd"]): SeoMeta {
  return {
    title,
    description,
    locale,
    canonical: absoluteUrl(PATHS[key][locale]),
    alternates: [
      ...LOCALES.map((l) => ({ hreflang: l, href: absoluteUrl(PATHS[key][l]) })),
      { hreflang: "x-default", href: absoluteUrl(PATHS[key].en) },
    ],
    jsonLd,
  };
}

export function homeSeo(locale: Locale): SeoMeta {
  const c = HOME[locale];
  return page("home", locale, c.seo.title, c.seo.description, [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Minory Studio",
      alternateName: "Minory",
      url: absoluteUrl(PATHS.home[locale]),
      sameAs: [APP_STORE_URL[locale], GOOGLE_PLAY_URL[locale]],
      description: c.seo.description,
      applicationCategory: "MusicApplication",
      operatingSystem: "iOS, Android",
      installUrl: APP_STORE_URL[locale],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    faqJsonLd(c.faq),
  ]);
}

export function featureSeo(id: FeatureKey, locale: Locale): SeoMeta {
  const c = FEATURES[id][locale];
  return page(id, locale, c.seo.title, c.seo.description, [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: c.toolTitle,
      description: c.seo.description,
      url: absoluteUrl(PATHS[id][locale]),
      inLanguage: locale,
      applicationCategory: "MusicApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    faqJsonLd(c.faq),
  ]);
}

export function privacySeo(locale: Locale): SeoMeta {
  return locale === "tr"
    ? page("privacy", locale, "Gizlilik Politikası | Minory", "Minory uygulamasının verilerinizi nasıl işlediği, reklamlar ve iletişim bilgileri.", [])
    : page("privacy", locale, "Privacy Policy | Minory", "How the Minory app handles your data, advertising and how to contact us.", []);
}

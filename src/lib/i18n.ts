import en from "../../messages/en.json";
import es from "../../messages/es.json";
import pt from "../../messages/pt.json";

export const locales = ["pt", "en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";
export const localeCookieName = "FR4GMNT_LOCALE";

export const localeHtmlTags: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
};

export type Messages = {
  Header: {
    descriptor: string;
    about: string;
    sound: string;
    sets: string;
    gallery: string;
    booking: string;
    navigationLabel: string;
    openMenu: string;
    closeMenu: string;
    menuText: string;
    closeMenuText: string;
    languageLabel: string;
    languageNames: Record<Locale, string>;
  };
  Hero: {
    eyebrow: string;
    genres: string;
    location: string;
    explore: string;
    imageAlt: string;
  };
  About: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    signature: string;
  };
  SelectedSets: {
    index: string;
    category: string;
    title: string;
    listen: string;
    coverAltPrefix: string;
  };
  Metadata: {
    title: string;
    description: string;
  };
};

const catalogs: Record<Locale, Messages> = { pt, en, es };

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getMessages(locale: Locale): Messages {
  return catalogs[locale];
}

export function localeFromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;

  const preferences = header
    .split(",")
    .map((entry, index) => {
      const [tag, ...parameters] = entry.trim().split(";");
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith("q="));
      const parsedQuality = qualityParameter ? Number(qualityParameter.trim().slice(2)) : 1;
      const quality = Number.isFinite(parsedQuality) ? parsedQuality : 0;

      return { tag: tag.toLowerCase(), quality, index };
    })
    .filter((preference) => preference.tag && preference.quality > 0 && preference.quality <= 1)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const { tag } of preferences) {
    const language = tag.split("-")[0];
    if (isLocale(language)) return language;
  }

  return defaultLocale;
}

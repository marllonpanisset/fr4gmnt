import en from "../../messages/en.json";
import es from "../../messages/es.json";
import pt from "../../messages/pt.json";

export const locales = ["pt", "en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";
export const localeCookieName = "FR4GMNT_LOCALE";
export const campaignSlugs: Record<Locale, string> = {
  pt: "campaign",
  en: "campaign",
  es: "campaign"
};

export const localeHtmlTags: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
};

export type Messages = {
  Header: {
    descriptor: string;
    about: string;
    campaign: string;
    sets: string;
    media: string;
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
    setLabel: string;
    listen: string;
    coverAltPrefix: string;
    coverBackSuffix: string;
    flipToBack: string;
    flipToFront: string;
  };
  Campaign: {
    index: string;
    eyebrow: string;
    title: string;
    opening: string;
    question: string;
    vision: string;
    cta: string;
    imageAlt: string;
  };
  Media: {
    index: string;
    title: string;
    intro: string;
    biographyTitle: string;
    biographyText: string;
    biographyAction: string;
    photosTitle: string;
    photosText: string;
    squarePhoto: string;
    landscapePhoto: string;
    portraitPhoto: string;
    transparentPhoto: string;
    transparentPhotoDescription: string;
    download: string;
    musicTitle: string;
    musicText: string;
    firstSet: string;
    secondSet: string;
    listen: string;
    riderTitle: string;
    riderText: string;
    riderUnavailable?: string;
    riderDownload?: string;
    presskitLabel: string;
    presskitText: string;
    presskitDownload: string;
    presskitUnavailable: string;
  };
  Contact: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    bookingLabel: string;
    emailNote: string;
    socialLabel: string;
    openExternal: string;
  };
  UnderFrequencyPage: {
    metadataTitle: string;
    metadataDescription: string;
    heroImageAlt: string;
    heroEyebrow: string;
    headline: string;
    subheading: string;
    scrollLabel: string;
    originIndex: string;
    originEyebrow: string;
    originTitle: string;
    originParagraphOne: string;
    originParagraphTwo: string;
    originStatement: string;
    visionIndex: string;
    visionEyebrow: string;
    visionTitle: string;
    visionText: string;
    connect: string;
    document: string;
    strengthen: string;
    dimensionsIndex: string;
    dimensionsEyebrow: string;
    dimensionsTitle: string;
    inDevelopment: string;
    digitalTitle: string;
    digitalText: string;
    physicalTitle: string;
    physicalText: string;
    physicalImageAlt: string;
    closingIndex: string;
    closingTextOne: string;
    closingTextTwo: string;
    closingSignature: string;
    closingCta: string;
    closingCtaNote: string;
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

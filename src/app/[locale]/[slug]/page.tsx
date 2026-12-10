import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UnderFrequencyPage } from "@/components/pages/UnderFrequencyPage";
import { campaignSlugs, getMessages, isLocale, locales } from "@/lib/i18n";

type PageParams = {
  locale: string;
  slug: string;
};

function getPageMessages({ locale: requestedLocale, slug }: PageParams) {
  if (!isLocale(requestedLocale) || campaignSlugs[requestedLocale] !== slug) {
    notFound();
  }

  return {
    locale: requestedLocale,
    messages: getMessages(requestedLocale).UnderFrequencyPage,
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale, slug: campaignSlugs[locale] }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const page = getPageMessages(await params);
  const paths = Object.fromEntries(
    locales.map((locale) => [`${locale === "pt" ? "pt-BR" : locale}`, `/${locale}/${campaignSlugs[locale]}`]),
  );

  return {
    title: page.messages.metadataTitle,
    description: page.messages.metadataDescription,
    alternates: {
      canonical: `/${page.locale}/${campaignSlugs[page.locale]}`,
      languages: paths,
    },
  };
}

export default async function UnderFrequencyRoute({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const page = getPageMessages(await params);

  return <UnderFrequencyPage locale={page.locale} messages={page.messages} />;
}

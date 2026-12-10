import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { getMessages, isLocale, localeHtmlTags, locales } from "@/lib/i18n";

const editorial = localFont({
  src: "../../../public/fonts/noto-sans-regular.ttf",
  variable: "--font-editorial",
  display: "swap",
});

const industrial = localFont({
  src: "../../../public/fonts/noto-sans-mono-regular.ttf",
  variable: "--font-industrial",
  display: "swap",
});

function getSiteOrigin() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  const origin = configuredUrl ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

  try {
    return new URL(origin);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!isLocale(requestedLocale)) notFound();

  const messages = getMessages(requestedLocale);
  const origin = getSiteOrigin();
  const canonical = new URL(`/${requestedLocale}`, origin);
  const languages = {
    "pt-BR": new URL("/pt", origin).toString(),
    en: new URL("/en", origin).toString(),
    es: new URL("/es", origin).toString(),
  };

  return {
    metadataBase: origin,
    title: messages.Metadata.title,
    description: messages.Metadata.description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: "FR4GMNT",
      title: messages.Metadata.title,
      description: messages.Metadata.description,
      url: canonical,
      locale: requestedLocale === "pt" ? "pt_BR" : requestedLocale === "es" ? "es_ES" : "en_US",
      alternateLocale: ["pt", "en", "es"]
        .filter((locale) => locale !== requestedLocale)
        .map((locale) => locale === "pt" ? "pt_BR" : locale === "es" ? "es_ES" : "en_US"),
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: requestedLocale } = await params;
  if (!isLocale(requestedLocale)) notFound();

  return (
    <html lang={localeHtmlTags[requestedLocale]} className={`${editorial.variable} ${industrial.variable}`}>
      <body>{children}</body>
    </html>
  );
}

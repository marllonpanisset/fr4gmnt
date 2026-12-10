import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedSets } from "@/components/sections/SelectedSets";
import { getMessages, isLocale } from "@/lib/i18n";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!isLocale(requestedLocale)) notFound();

  const messages = getMessages(requestedLocale);

  return (
    <main className="site-shell">
      <Header locale={requestedLocale} messages={messages.Header} />
      <Hero messages={messages.Hero} />
      <About messages={messages.About} />
      <SelectedSets messages={messages.SelectedSets} />
    </main>
  );
}

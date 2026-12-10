"use client";

import { usePathname, useRouter } from "next/navigation";
import { localeCookieName, type Locale } from "@/lib/i18n";

const languageOptions: { locale: Locale; flag: string; code: string }[] = [
  { locale: "pt", flag: "🇧🇷", code: "PT" },
  { locale: "en", flag: "🇬🇧", code: "EN" },
  { locale: "es", flag: "🇪🇸", code: "ES" },
];

type LanguageSwitcherProps = {
  currentLocale: Locale;
  labels: {
    languageLabel: string;
    languageNames: Record<Locale, string>;
  };
  variant: "desktop" | "mobile";
};

export function LanguageSwitcher({ currentLocale, labels, variant }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const localizedPath = pathname.replace(/^\/(pt|en|es)(?=\/|$)/, "");

  function switchLocale(locale: Locale) {
    // This runs from an explicit user click and persists the user's manual choice.
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `${localeCookieName}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${
      window.location.protocol === "https:" ? "; Secure" : ""
    }`;

    const nextPath = `/${locale}${localizedPath}`;
    router.push(`${nextPath}${window.location.search}${window.location.hash}`);
  }

  return (
    <nav
      aria-label={labels.languageLabel}
      className={`language-switcher language-switcher--${variant}`}
    >
      {languageOptions.map(({ locale, flag, code }) => (
        <a
          aria-current={currentLocale === locale ? "page" : undefined}
          aria-label={labels.languageNames[locale]}
          className="language-switcher__link"
          href={`/${locale}${localizedPath}`}
          key={locale}
          onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
              return;
            }

            event.preventDefault();
            switchLocale(locale);
          }}
        >
          <span aria-hidden="true" className="language-switcher__flag">{flag}</span>
          <span>{code}</span>
        </a>
      ))}
    </nav>
  );
}

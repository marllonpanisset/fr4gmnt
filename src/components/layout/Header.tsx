"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import type { Locale, Messages } from "@/lib/i18n";

const linkKeys = ["about", "sets", "campaign", "media", "booking"] as const;
const linkAnchors = ["#about", "#sets", "#campaign", "#media", "#booking"] as const;

type HeaderProps = {
  locale: Locale;
  messages: Messages["Header"]
};

export function Header({ locale, messages }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const pathname = usePathname();

  // Detect if we're on the campaign page: /${locale}/campaign
  const isCampaignPage = pathname === `/${locale}/campaign`;

  // Build link hrefs:
  // - On home page (/${locale}): use anchors like #about, #sets, etc.
  // - On campaign page (/${locale}/campaign): link to home with anchors /${locale}#about, etc.
  const links = linkKeys.map((key, index) => {
    const anchor = linkAnchors[index];
    // If on campaign page, prefix with locale; otherwise just use the anchor
    const href = isCampaignPage ? `/${locale}${anchor}` : anchor;
    return {
      label: messages[key],
      href,
      featured: key === "booking",
    };
  });

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="site-header__identity" href={`/${locale}`} aria-label="FR4GMNT">
        <span className="site-header__mark" aria-hidden="true">
          FR<span>4</span>GMNT
        </span>
        <span className="site-header__descriptor">{messages.descriptor}</span>
      </a>

      <div className="site-header__desktop-controls">
        <nav className="site-nav site-nav--desktop" aria-label={messages.navigationLabel}>
          {links.map((link, index) => (
            <a
              className={link.featured ? "site-nav__link site-nav__link--featured" : "site-nav__link"}
              href={link.href}
              key={link.label}
            >
              <span className="site-nav__number">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <LanguageSwitcher currentLocale={locale} labels={messages} variant="desktop" />
      </div>

      <button
        className="site-header__menu-toggle"
        type="button"
        aria-label={menuOpen ? messages.closeMenu : messages.openMenu}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? messages.closeMenuText : messages.menuText}</span>
        {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
      </button>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label={messages.navigationLabel}
            className="site-nav site-nav--mobile"
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            key="mobile-navigation"
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            {links.map((link, index) => (
              <a
                className={link.featured ? "site-nav__link site-nav__link--featured" : "site-nav__link"}
                href={link.href}
                key={link.label}
                onClick={closeMenu}
              >
                <span className="site-nav__number">0{index + 1}</span>
                {link.label}
              </a>
            ))}
            <LanguageSwitcher currentLocale={locale} labels={messages} variant="mobile" />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

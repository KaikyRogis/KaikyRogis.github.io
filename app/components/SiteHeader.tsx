"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import type { Locale, SiteCopy } from "../content";

type Props = { copy: SiteCopy; locale: Locale };

export function SiteHeader({ copy, locale }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const links = [
    ["#about", copy.nav.about],
    ["#projects", copy.nav.projects],
    ["#skills", copy.nav.skills],
    ["#journey", copy.nav.journey],
    ["#contact", copy.nav.contact],
  ];

  return (
    <header className="site-header">
      <a className="site-header__mark" href="#top" aria-label={copy.nav.home}>
        KR
      </a>
      <nav
        id="site-menu"
        className="site-header__nav"
        data-open={isMenuOpen}
        aria-label={copy.nav.label}
      >
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>
      <a
        className="site-header__language"
        href={copy.meta.otherLanguageUrl}
        hrefLang={locale === "pt" ? "en" : "pt-BR"}
        aria-label={copy.meta.otherLanguageLabel}
      >
        <span data-active={locale === "pt"}>PT</span>
        <span data-active={locale === "en"}>EN</span>
      </a>
      <button
        className="site-header__toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="site-menu"
        aria-label={isMenuOpen ? copy.nav.close : copy.nav.open}
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        {isMenuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

"use client";

import { MotionConfig } from "motion/react";

import { getCopy } from "../content";
import type { Locale } from "../content";
import { About } from "./About";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Journey } from "./Journey";
import { Projects } from "./Projects";
import { ScrollStrip } from "./ScrollStrip";
import { SiteHeader } from "./SiteHeader";
import { Skills } from "./Skills";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#content">
        {copy.nav.skip}
      </a>
      <SiteHeader copy={copy} locale={locale} />
      <main id="content">
        <Hero copy={copy} />
        <ScrollStrip words={copy.strip} />
        <About copy={copy} />
        <Projects copy={copy} locale={locale} />
        <Skills copy={copy} locale={locale} />
        <Journey copy={copy} />
        <Contact copy={copy} />
      </main>
    </MotionConfig>
  );
}

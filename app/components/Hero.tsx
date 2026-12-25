"use client";

import { useRef } from "react";
import { ArrowDown, Download } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import type { SiteCopy } from "../content";
import { RESUME_FILE, RESUME_URL } from "../content/contact";
import { useTextScale } from "../hooks/useTextScale";
import { HeroPortrait } from "./HeroPortrait";

export function Hero({ copy }: { copy: SiteCopy }) {
  const heroRef = useRef<HTMLElement>(null);
  useTextScale();
  const isMotionReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const travel = isMotionReduced ? 0 : 1;
  const firstNameX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${-45 * travel}%`],
  );
  const lastNameX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${45 * travel}%`],
  );

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero__burst" aria-hidden="true" />
      <h1 className="hero__name">
        <motion.span className="hero__word" style={{ x: firstNameX }}>
          <span className="hero__letters">KAIKY</span>
        </motion.span>{" "}
        <motion.span
          className="hero__word hero__word--last"
          style={{ x: lastNameX }}
        >
          <span className="hero__letters">ROGIS</span>
        </motion.span>
      </h1>
      <HeroPortrait copy={copy} areaRef={heroRef} />
      <p className="hero__lead">{copy.hero.lead}</p>
      <div className="hero__actions">
        <a className="button button--solid" href="#projects">
          {copy.hero.projects}
          <ArrowDown aria-hidden="true" />
        </a>
        <a className="button" href={RESUME_URL} download={RESUME_FILE}>
          {copy.hero.resume}
          <Download aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import type { Locale } from "../content";
import type { Project } from "../content/projects";

type Props = {
  project: Project;
  locale: Locale;
  openLabel: string;
  roleLabel: string;
  onOpen: () => void;
};

/**
 * Stacked panels are sticky, so a focused button can sit under the next panel.
 * Scrolling to the panel's place in the flow uncovers it for keyboard users.
 */
function uncoverPanel(panel: HTMLElement | null) {
  const section = panel?.parentElement;
  if (!panel || !section) return;

  let top = section.getBoundingClientRect().top + window.scrollY;
  let previous = panel.previousElementSibling;
  while (previous) {
    if (previous.matches(".project")) {
      top += previous.getBoundingClientRect().height;
    }
    previous = previous.previousElementSibling;
  }
  window.scrollTo({ top, behavior: "instant" });
}

export function ProjectPanel({
  project,
  locale,
  openLabel,
  roleLabel,
  onOpen,
}: Props) {
  const panelRef = useRef<HTMLElement>(null);
  const isMotionReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "start start"],
  });
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [isMotionReduced ? -2 : 7, -2],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [isMotionReduced ? 0 : 120, 0],
  );
  const [cover] = project.shots;
  const { phoneShot } = project;

  return (
    <article
      className={`project project--${project.slug}`}
      id={project.slug}
      ref={panelRef}
    >
      <div className="project__inner">
        <h3 className="project__title">{project.title}</h3>
        <div className="project__info">
          <p className="project__category">
            {project.category[locale]}
            <span>{project.status[locale]}</span>
          </p>
          <p className="project__summary">{project.summary[locale]}</p>
          <p className="project__role">
            <strong>{roleLabel}</strong>
            {project.role[locale]}
          </p>
          <button
            className="button button--solid"
            type="button"
            aria-haspopup="dialog"
            onClick={onOpen}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) {
                uncoverPanel(panelRef.current);
              }
            }}
          >
            {openLabel}
            <span className="sr-only">: {project.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
        <motion.div className="project__media" style={{ rotate, y }}>
          <Image
            className="project__cover"
            src={cover.src}
            alt={cover.alt[locale]}
            width={cover.width}
            height={cover.height}
          />
          {phoneShot && (
            <Image
              className="project__phone"
              src={phoneShot.src}
              alt={phoneShot.alt[locale]}
              width={phoneShot.width}
              height={phoneShot.height}
            />
          )}
        </motion.div>
      </div>
    </article>
  );
}

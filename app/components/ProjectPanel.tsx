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
import { scrollToPinnedPanel, usePinnedPanel } from "../hooks/usePinnedPanel";

type Props = {
  project: Project;
  locale: Locale;
  openLabel: string;
  roleLabel: string;
  onOpen: () => void;
};

export function ProjectPanel({
  project,
  locale,
  openLabel,
  roleLabel,
  onOpen,
}: Props) {
  const panelRef = useRef<HTMLElement>(null);
  const flowRef = useRef<HTMLSpanElement>(null);
  usePinnedPanel(panelRef);
  const isMotionReduced = useReducedMotion();
  const { scrollYProgress: entry } = useScroll({
    target: panelRef,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: hold } = useScroll({
    target: flowRef,
    offset: ["start 0", "start -1"],
  });
  // Um painel travado não "anda" na página, então a medida vem de `flowRef`.
  // A tela entra subindo e continua deslizando devagar com o painel travado,
  // para a rolagem nunca parecer parada.
  const rotate = useTransform(() =>
    isMotionReduced ? -2 : 7 - 9 * entry.get() - 2 * hold.get(),
  );
  const y = useTransform(() =>
    isMotionReduced ? 0 : 120 * (1 - entry.get()) - 56 * hold.get(),
  );
  const [cover] = project.shots;
  const { phoneShot } = project;

  return (
    <>
      <span ref={flowRef} className="project__flow" aria-hidden="true" />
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
                  scrollToPinnedPanel(panelRef.current);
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
    </>
  );
}

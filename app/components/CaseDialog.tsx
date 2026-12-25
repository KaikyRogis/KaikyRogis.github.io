"use client";

import { useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { motion } from "motion/react";

import type { Locale, SiteCopy } from "../content";
import type { Project } from "../content/projects";
import { useDialogFocus } from "../hooks/useDialogFocus";

type Props = {
  project: Project;
  copy: SiteCopy;
  locale: Locale;
  onClose: () => void;
};

const SHEET_EASING = [0.16, 1, 0.3, 1] as const;

export function CaseDialog({ project, copy, locale, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogFocus(true, dialogRef, onClose);

  const labels = copy.projects;
  const story = [
    [labels.problem, project.problem[locale]],
    [labels.solution, project.solution[locale]],
    [labels.contribution, project.contribution[locale]],
  ];
  const lists = [
    { title: labels.implemented, items: project.implemented[locale] },
    { title: labels.inProgress, items: project.inProgress[locale] },
    { title: labels.planned, items: project.planned[locale] },
    { title: labels.stack, items: project.stack },
  ].filter((list) => list.items.length > 0);
  const shots = project.phoneShot
    ? [...project.shots, project.phoneShot]
    : project.shots;

  return (
    <motion.div
      className="case-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className={`case project--${project.slug}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        ref={dialogRef}
        initial={{ y: "12%" }}
        animate={{ y: 0 }}
        exit={{ y: "12%" }}
        transition={{ duration: 0.45, ease: SHEET_EASING }}
      >
        <header className="case__header">
          <h2 id="case-title">{project.title}</h2>
          <button type="button" onClick={onClose} aria-label={labels.close}>
            <X aria-hidden="true" />
          </button>
        </header>
        <div className="case__story">
          {story.map(([title, text]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <div className="case__shots">
          {shots.map((shot) => (
            <figure key={shot.src} data-portrait={shot.height > shot.width}>
              <Image
                src={shot.src}
                alt={shot.alt[locale]}
                width={shot.width}
                height={shot.height}
              />
              <figcaption>{shot.caption[locale]}</figcaption>
            </figure>
          ))}
        </div>
        <div className="case__lists">
          {lists.map((list) => (
            <section key={list.title}>
              <h3>{list.title}</h3>
              <ul>
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <footer className="case__footer">
          <p>{project.note[locale]}</p>
          {project.partner && (
            <a href={project.partner.url} target="_blank" rel="noreferrer">
              {project.partner.credit[locale]}
            </a>
          )}
        </footer>
      </motion.div>
    </motion.div>
  );
}

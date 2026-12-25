"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "motion/react";

import type { Locale, SiteCopy } from "../content";
import { projects } from "../content/projects";
import type { Project } from "../content/projects";
import { CaseDialog } from "./CaseDialog";
import { ProjectPanel } from "./ProjectPanel";

type Props = { copy: SiteCopy; locale: Locale };

export function Projects({ copy, locale }: Props) {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setOpenProject(null), []);

  return (
    <section
      className="projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2 className="sr-only" id="projects-title">
        {copy.projects.title}
      </h2>
      {projects.map((project) => (
        <ProjectPanel
          key={project.slug}
          project={project}
          locale={locale}
          openLabel={copy.projects.open}
          roleLabel={copy.projects.role}
          onOpen={() => setOpenProject(project)}
        />
      ))}
      <AnimatePresence>
        {openProject && (
          <CaseDialog
            project={openProject}
            copy={copy}
            locale={locale}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

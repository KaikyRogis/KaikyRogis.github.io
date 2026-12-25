"use client";

import { useState } from "react";

import type { Locale, SiteCopy } from "../content";
import { skillGroups } from "../content/skills";
import type { SkillLevel } from "../content/types";

type Props = { copy: SiteCopy; locale: Locale };

const levels: SkillLevel[] = ["frequent", "practical", "learning"];

export function Skills({ copy, locale }: Props) {
  const [highlightedLevel, setHighlightedLevel] = useState<SkillLevel | null>(
    null,
  );

  function toggleLevel(level: SkillLevel) {
    setHighlightedLevel((current) => (current === level ? null : level));
  }

  return (
    <section className="skills" id="skills">
      <div className="skills__heading">
        <h2 className="title">{copy.skills.title}</h2>
        <p>{copy.skills.lead}</p>
      </div>
      <div
        className="skills__levels"
        role="group"
        aria-label={copy.skills.filterLabel}
      >
        {levels.map((level) => (
          <button
            key={level}
            className={`skill skill--${level}`}
            type="button"
            aria-pressed={highlightedLevel === level}
            onClick={() => toggleLevel(level)}
          >
            {copy.skills.levels[level]}
          </button>
        ))}
      </div>
      <div className="skills__groups">
        {skillGroups.map((group) => (
          <section key={group.title.pt}>
            <h3>{group.title[locale]}</h3>
            <ul>
              {group.skills.map(({ name, level }) => (
                <li
                  key={name.pt}
                  className={`skill skill--${level}`}
                  data-dimmed={
                    highlightedLevel !== null && highlightedLevel !== level
                  }
                >
                  {name[locale]}
                  <span className="sr-only">, {copy.skills.levels[level]}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h3 className="languages__title">{copy.skills.languagesTitle}</h3>
      <ul className="languages">
        {copy.skills.languages.map(({ name, level, detail }) => (
          <li key={name}>
            <p className="languages__name">
              {name} <span>{level}</span>
            </p>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

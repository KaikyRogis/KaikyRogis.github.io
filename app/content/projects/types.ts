import type { LocalizedList, LocalizedText } from "../types";

export type ProjectShot = {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  category: LocalizedText;
  status: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  contribution: LocalizedText;
  stack: string[];
  implemented: LocalizedList;
  inProgress: LocalizedList;
  planned: LocalizedList;
  shots: ProjectShot[];
  phoneShot?: ProjectShot;
  note: LocalizedText;
  partner?: { credit: LocalizedText; url: string };
};

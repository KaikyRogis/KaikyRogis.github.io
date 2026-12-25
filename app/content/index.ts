import { en } from "./en";
import { pt } from "./pt";
import type { SiteCopy } from "./pt";
import type { Locale } from "./types";

export type { SiteCopy } from "./pt";
export type { Locale } from "./types";

const copyByLocale: Record<Locale, SiteCopy> = { pt, en };

export function getCopy(locale: Locale) {
  return copyByLocale[locale];
}

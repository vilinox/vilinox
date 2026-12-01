import type { Locale } from "./config";
import zh, { type Dictionary } from "./dictionaries/zh";
import en from "./dictionaries/en";

export type { Dictionary };
export * from "./config";

const dictionaries: Record<Locale, Dictionary> = { zh, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

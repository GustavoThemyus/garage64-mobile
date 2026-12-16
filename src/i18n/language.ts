import { CAR_TEXT_PT } from "./carText";
import { en, Strings } from "./en";
import { pt } from "./pt";

export type Language = "pt" | "en";

export const STRINGS: Record<Language, Strings> = { en, pt };

export function isLanguage(value: unknown): value is Language {
  return value === "pt" || value === "en";
}

// Primeira abertura: português se o aparelho estiver em português, inglês no resto.
export function languageFromLocale(locale: string | undefined): Language {
  return locale?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function carText(text: string, language: Language): string {
  return language === "pt" ? (CAR_TEXT_PT[text] ?? text) : text;
}

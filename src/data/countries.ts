import { Language, STRINGS } from "../i18n/language";

// Converte o código ISO do mock (info.countryCode) no nome. Código sem entrada aparece como está.
export function countryName(code: string, language: Language = "en"): string {
  const names: Record<string, string> = STRINGS[language].countries;
  return names[code] ?? code;
}

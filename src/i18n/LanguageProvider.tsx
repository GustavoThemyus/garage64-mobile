import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Platform } from "react-native";

import type { Strings } from "./en";
import { carText, isLanguage, Language, languageFromLocale, STRINGS } from "./language";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Strings;
  // traduz um texto do catálogo
  ct: (text: string) => string;
};

const STORAGE_KEY = "garage64:language";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function deviceLanguage(): Language {
  return languageFromLocale(Intl.DateTimeFormat().resolvedOptions().locale);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(deviceLanguage);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (alive && isLanguage(stored)) setLanguageState(stored);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // o navegador usa o lang pra hifenização, leitor de tela e oferta de tradução
  useEffect(() => {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: STRINGS[language],
      ct: (text) => carText(text, language),
    }),
    [language, setLanguage],
  );

  // evita mostrar um idioma e trocar logo em seguida
  if (!ready) return null;

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useI18n must be used inside LanguageProvider");
  return context;
}

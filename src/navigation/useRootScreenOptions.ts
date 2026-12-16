import { useI18n } from "@/src/i18n/LanguageProvider";

// O botão de voltar do iOS mostra o título da tela anterior; na web ele vira o título da aba do navegador.
const TAB_TITLES = {
  "(catalog)": "catalog",
  "(builds)": "builds",
  "(assistant)": "assistant",
  "(settings)": "settings",
} as const;

export function useRootScreenOptions() {
  const { t } = useI18n();

  return {
    tabs: (focused: string | undefined) => ({
      headerShown: false,
      title: t.tabs[TAB_TITLES[focused as keyof typeof TAB_TITLES] ?? "catalog"],
    }),
    carDetails: { title: t.screens.details },
    account: { title: t.screens.account },
  };
}

import { Stack } from "expo-router";
import {
  DarkTheme,
  DefaultTheme,
  getFocusedRouteNameFromRoute,
  ThemeProvider,
} from "expo-router/react-navigation";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { ReactNode, useEffect, useMemo } from "react";
import "react-native-reanimated";

import { AuthProvider, useAuth } from "@/src/auth/AuthProvider";
import { CarsProvider } from "@/src/data/CarsProvider";
import { buildsRepository, carsRepository } from "@/src/data/repositories";
import { LanguageProvider, useI18n } from "@/src/i18n/LanguageProvider";
import { BuildsProvider } from "@/src/storage/BuildsProvider";
import { AppThemeProvider } from "@/src/theme/ThemeProvider";
import { useThemeController } from "@/src/theme/useTheme";

export {
  ErrorBoundary,
} from "expo-router";

// O botão de voltar do iOS mostra o título da tela anterior. Sem título, a rota raiz "(tabs)" aparecia com o nome do arquivo.
const TAB_TITLES = {
  "(catalog)": "catalog",
  "(builds)": "builds",
  "(assistant)": "assistant",
  "(settings)": "settings",
} as const;

export const unstable_settings = {
  // base da pilha ao recarregar numa tela empilhada
  anchor: "(tabs)",
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <CarsProvider repository={carsRepository}>
            <SessionBuildsProvider>
              <RootLayoutContent />
            </SessionBuildsProvider>
          </CarsProvider>
        </AuthProvider>
      </LanguageProvider>
    </AppThemeProvider>
  );
}

function SessionBuildsProvider({ children }: { children: ReactNode }) {
  const { sessionKey } = useAuth();
  return (
    <BuildsProvider repository={buildsRepository} sessionKey={sessionKey}>
      {children}
    </BuildsProvider>
  );
}

function RootLayoutContent() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const { scheme, colors } = useThemeController();
  const { t } = useI18n();

  const navigationTheme = useMemo(() => {
    const base = scheme === "dark" ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.accentText,
        background: colors.background,
        card: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        notification: colors.accent,
      },
    };
  }, [scheme, colors]);

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={({ route }) => ({
            headerShown: false,
            title:
              t.tabs[TAB_TITLES[getFocusedRouteNameFromRoute(route) as keyof typeof TAB_TITLES] ?? "catalog"],
          })}
        />
        <Stack.Screen name="carDetails" options={{ title: t.screens.details }} />
        <Stack.Screen name="account" options={{ title: t.screens.account, presentation: "modal" }} />
      </Stack>
    </ThemeProvider>
  );
}

import { Stack } from "expo-router/js-stack";
import {
  DarkTheme,
  DefaultTheme,
  getFocusedRouteNameFromRoute,
  ThemeProvider,
} from "expo-router/react-navigation";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { ReactNode, useEffect, useMemo } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";

import { useStackTransition } from "@/src/components/motion/useStackTransition";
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

// Título da rota raiz: vira o título da aba do navegador; sem ele aparecia "(tabs)".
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

  return (
    <GestureHandlerRootView style={styles.root}>
      <RootLayoutNav />
    </GestureHandlerRootView>
  );
}

function RootLayoutNav() {
  const { scheme, colors } = useThemeController();
  const { t } = useI18n();
  const transition = useStackTransition();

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
      <Stack screenOptions={transition}>
        <Stack.Screen
          name="(tabs)"
          options={({ route }: { route: Parameters<typeof getFocusedRouteNameFromRoute>[0] }) => ({
            headerShown: false,
            title:
              t.tabs[TAB_TITLES[getFocusedRouteNameFromRoute(route) as keyof typeof TAB_TITLES] ?? "catalog"],
          })}
        />
        <Stack.Screen name="carDetails" options={{ title: t.screens.details }} />
        <Stack.Screen
          name="account"
          // a folha anima sozinha sobre a tela de baixo
          options={{
            title: t.screens.account,
            presentation: "transparentModal",
            headerShown: false,
            animation: "none",
            gestureEnabled: false,
            cardStyle: { backgroundColor: "transparent" },
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

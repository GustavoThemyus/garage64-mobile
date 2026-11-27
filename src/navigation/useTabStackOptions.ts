import { createElement } from "react";
import { Platform } from "react-native";
import type { NativeStackNavigationOptions } from "expo-router/native-stack";

import { AvatarButton } from "@/src/components/account/AvatarButton";
import { hasSupabase } from "@/src/config/env";
import { useTheme } from "@/src/theme/useTheme";

// Título na cor de texto e não no amarelo, que sumia sobre as fotos claras. O contraste sob o header é do sistema
// (borda de rolagem do iOS 26) e só funciona se a lista da tela for o primeiro filho dela, o que também faz o título grande colapsar.
export function useTabStackOptions(): NativeStackNavigationOptions {
  const theme = useTheme();

  return {
    headerLargeTitle: Platform.OS === "ios",
    // na web não existe título grande nem vidro do sistema: header opaco, na cor do tema
    ...(Platform.OS === "web" && {
      headerTransparent: false,
      headerStyle: { backgroundColor: theme.background },
    }),
    headerTintColor: theme.accentText,
    // a foto de perfil fica à esquerda em todas as tabs; o filtro continua à direita
    headerLeft: hasSupabase ? () => createElement(AvatarButton) : undefined,
    headerTitleStyle: { color: theme.textPrimary },
    headerLargeTitleStyle: { color: theme.textPrimary },
    contentStyle: { backgroundColor: theme.background },
  };
}

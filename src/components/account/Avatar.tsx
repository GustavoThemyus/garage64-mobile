import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { initials } from "@/src/auth/names";
import { Account } from "@/src/auth/types";
import { useTheme } from "@/src/theme/useTheme";

type AvatarProps = {
  account: Account | null;
  size: number;
};

// Foto; sem foto (ou se ela não carregar), as iniciais; convidado mostra o ícone de pessoa.
export function Avatar({ account, size }: AvatarProps) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  const url = account && !account.anonymous ? account.avatarUrl : null;
  useEffect(() => setFailed(false), [url]);

  const letters = account && !account.anonymous ? initials(account.name) : "";
  const shape = { width: size, height: size, borderRadius: size / 2 };

  if (url && !failed) {
    return <Image source={url} style={shape} contentFit="cover" onError={() => setFailed(true)} />;
  }

  return (
    <View
      style={[
        styles.center,
        shape,
        { backgroundColor: letters ? theme.accent : theme.surfaceElevated },
      ]}
    >
      {letters ? (
        <Text
          style={[styles.letters, { color: theme.onAccent, fontSize: size * 0.4 }]}
          allowFontScaling={false}
        >
          {letters}
        </Text>
      ) : (
        <Ionicons name="person" size={size * 0.6} color={theme.textSecondary} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  letters: {
    fontWeight: "700",
  },
});

import { router } from "expo-router";
import { Platform, Pressable, StyleSheet } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { spacing } from "@/src/theme/tokens";
import { Avatar } from "./Avatar";

export function AvatarButton() {
  const { account } = useAuth();

  return (
    <Pressable
      onPress={() => router.push("/account")}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Account"
      style={Platform.OS !== "ios" && styles.spaced}
    >
      <Avatar account={account} size={32} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // no iOS o próprio header já dá a margem
  spaced: {
    marginHorizontal: spacing.md,
  },
});

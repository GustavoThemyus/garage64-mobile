import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { useTheme } from "@/src/theme/useTheme";

export default function NotFoundScreen() {
  const theme = useTheme();
  const { t } = useI18n();
  return (
    <>
      <Stack.Screen options={{ title: t.screens.oops }} />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {t.screens.missingScreen}
        </Text>

        <Link href="/" style={styles.link}>
          <Text style={[styles.linkText, { color: theme.textSecondary }]}>
            {t.screens.goHome}
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontSize: 17,
  },
});

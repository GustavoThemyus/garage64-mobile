import { router, Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import CountryFlag from "react-native-country-flag";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionButton } from "@/src/components/ActionButton";
import { Chip } from "@/src/components/detail/Chip";
import { CompareSection } from "@/src/components/detail/CompareSection";
import { InfoRow } from "@/src/components/detail/InfoRow";
import { SectionCard } from "@/src/components/detail/SectionCard";
import { StatTile } from "@/src/components/detail/StatTile";
import { EmptyState } from "@/src/components/EmptyState";
import { useCars } from "@/src/data/CarsProvider";
import { countryName } from "@/src/data/countries";
import {
  getIdentificationRows,
  getPerformanceStats,
  getSpecRows,
} from "@/src/data/formatters";
import { CarDetailSkeleton } from "@/src/components/skeleton/screens";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { CarImage } from "@/src/components/CarImage";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

export default function CarDetails() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { carId } = useLocalSearchParams<{ carId: string }>();
  const { getCar, ready } = useCars();
  const car = getCar(Number(carId));
  const { t, language, ct } = useI18n();

  if (!car && !ready) return <CarDetailSkeleton />;

  if (!car) {
    return (
      <>
        <Stack.Screen options={{ title: t.screens.notFound }} />
        <EmptyState
          title={t.detail.notFoundTitle}
          message={t.detail.notFoundMessage}
        />
      </>
    );
  }

  const identification = getIdentificationRows(car, language);
  const stats = getPerformanceStats(car.performance, language);
  const specs = getSpecRows(car, language);

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + spacing.xxl },
      ]}
    >
      <Stack.Screen options={{ title: car.info.model }} />

      <CarImage url={car.info.image} full style={styles.hero} />

      <View style={styles.titleBlock}>
        <Text style={[styles.brand, { color: theme.accentText }]}>
          {car.info.brand}
        </Text>
        <Text style={[styles.model, { color: theme.textPrimary }]}>
          {car.info.model}
        </Text>
        <View style={styles.chips}>
          <Chip label={ct(car.specs.type)} />
          <Chip
            label={countryName(car.info.countryCode, language)}
            leading={
              <CountryFlag
                isoCode={car.info.countryCode.toLowerCase()}
                size={12}
              />
            }
          />
        </View>
      </View>

      <SectionCard title={t.detail.identification}>
        {identification.map((row, index) => (
          <InfoRow
            key={row.key}
            label={row.label}
            value={row.value}
            isLast={index === identification.length - 1}
          />
        ))}
      </SectionCard>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          {t.detail.performance}
        </Text>
        <View style={styles.tiles}>
          {stats.map((stat) => (
            <StatTile key={stat.key} stat={stat} />
          ))}
        </View>
      </View>

      <SectionCard title={t.detail.specifications}>
        {specs.map((row, index) => (
          <InfoRow
            key={row.key}
            label={row.label}
            value={row.value}
            isLast={index === specs.length - 1}
          />
        ))}
      </SectionCard>

      <SectionCard title={t.fields.curiosities}>
        {car.history.curiosities.map((text, index) => (
          <Text
            key={index}
            style={[
              styles.curiosity,
              { color: theme.textPrimary },
              index < car.history.curiosities.length - 1 && {
                borderBottomColor: theme.separator,
                borderBottomWidth: StyleSheet.hairlineWidth,
              },
            ]}
          >
            {ct(text)}
          </Text>
        ))}
      </SectionCard>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          {t.fields.appearances}
        </Text>
        <View style={styles.chips}>
          {car.history.appearances.map((appearance) => (
            <Chip key={appearance} label={ct(appearance)} />
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        <ActionButton
          label={t.detail.createBuild}
          onPress={() =>
            router.push({
              pathname: "/configurator",
              params: { carId: car.info.id },
            })
          }
        />
        <CompareSection car={car} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  hero: {
    width: "100%",
    aspectRatio: 16 / 10,
    borderRadius: radius.lg,
    borderCurve: "continuous",
  },
  titleBlock: {
    gap: spacing.xs,
  },
  brand: {
    ...typography.eyebrow,
  },
  model: {
    ...typography.title,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.eyebrow,
    paddingHorizontal: spacing.xs,
  },
  tiles: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  actions: {
    gap: spacing.md,
  },
  curiosity: {
    ...typography.body,
    lineHeight: 25,
    paddingVertical: spacing.md,
  },
});

import { router, Stack, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionButton } from "@/src/components/ActionButton";
import { CompatibilityPanel } from "@/src/components/configurator/CompatibilityPanel";
import { OptionPicker } from "@/src/components/configurator/OptionPicker";
import { OutputPanel } from "@/src/components/configurator/OutputPanel";
import { SliderControl } from "@/src/components/configurator/SliderControl";
import { SwitchControl } from "@/src/components/configurator/SwitchControl";
import { ControlCard } from "@/src/components/configurator/ControlCard";
import { EmptyState } from "@/src/components/EmptyState";
import { useCars } from "@/src/data/CarsProvider";
import {
  ASPIRATIONS,
  ASPIRATION_IDS,
  FACTORY_ID,
  getPartOptions,
} from "@/src/data/partsCatalog";
import { getConfigRanges, getFactoryConfig, isFactoryAwd } from "@/src/engine/config";
import { evaluateBuild } from "@/src/engine/evaluate";
import { ConfiguratorSkeleton } from "@/src/components/skeleton/screens";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { useBuilds } from "@/src/storage/BuildsProvider";
import { CarImage } from "@/src/components/CarImage";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { AspirationId, Build, BuildConfig, PartField } from "@/src/types/build";
import { Car } from "@/src/types/car";

export default function ConfiguratorScreen() {
  const { carId, buildId } = useLocalSearchParams<{
    carId?: string;
    buildId?: string;
  }>();
  const { ready, getBuild } = useBuilds();
  const { getCar, ready: carsReady } = useCars();
  const { t } = useI18n();

  // buildId edita uma build salva; sem ele, cria uma nova a partir do carId
  const existing = buildId ? getBuild(buildId) : undefined;
  const car = getCar(existing ? existing.carId : Number(carId));

  if ((buildId && !existing && !ready) || (!car && !carsReady)) {
    return <ConfiguratorSkeleton />;
  }

  if (!car) {
    return (
      <>
        <Stack.Screen options={{ title: t.configurator.screen }} />
        <EmptyState
          title={t.configurator.notFoundTitle}
          message={t.configurator.notFoundMessage}
        />
      </>
    );
  }

  return <ConfiguratorForm car={car} existing={existing} />;
}

function ConfiguratorForm({ car, existing }: { car: Car; existing?: Build }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { saveBuild } = useBuilds();
  const { t, ct } = useI18n();

  const factoryConfig = useMemo(() => getFactoryConfig(car), [car]);
  const ranges = useMemo(() => getConfigRanges(car), [car]);
  const factory = useMemo(
    () => evaluateBuild(car, factoryConfig),
    [car, factoryConfig],
  );

  const [config, setConfig] = useState<BuildConfig>(
    existing?.config ?? factoryConfig,
  );
  const [name, setName] = useState(existing?.name ?? t.configurator.defaultName(car.info.model));

  const result = useMemo(() => evaluateBuild(car, config), [car, config]);

  function update<K extends keyof BuildConfig>(key: K, value: BuildConfig[K]) {
    setConfig((current) => ({ ...current, [key]: value }));
  }

  function partOptions(field: PartField) {
    return getPartOptions(car, field).map((option) => ({
      id: option.id,
      label: ct(option.label),
      isFactory: option.id === FACTORY_ID,
    }));
  }

  const aspirationOptions = ASPIRATION_IDS.map((id) => ({
    id,
    label: ct(ASPIRATIONS[id].label),
    isFactory: id === factoryConfig.aspiration,
  }));

  function handleSave() {
    saveBuild({
      id: existing?.id,
      carId: car.info.id,
      name: name.trim() || t.configurator.defaultName(car.info.model),
      config,
      computed: result.performance,
      warnings: result.warnings,
    });
    router.dismissTo("/builds");
  }

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + spacing.xxl },
      ]}
    >
      <Stack.Screen options={{ title: existing ? t.configurator.editTitle : t.configurator.newTitle }} />

      <View style={styles.carRow}>
        <CarImage url={car.info.image} style={styles.thumb} />
        <View style={styles.carText}>
          <Text style={[styles.carBrand, { color: theme.accentText }]}>
            {car.info.brand}
          </Text>
          <Text style={[styles.carModel, { color: theme.textPrimary }]}>
            {car.info.model}
          </Text>
          <Text style={[styles.carHint, { color: theme.textSecondary }]}>
            {t.configurator.hint}
          </Text>
        </View>
      </View>

      <SliderControl
        title={t.fields.displacement}
        range={ranges.displacement}
        value={config.displacement}
        decimals={1}
        unit="L"
        onChange={(value) => update("displacement", value)}
      />

      {ranges.valves ? (
        <SliderControl
          title={t.fields.valves}
          range={ranges.valves}
          value={config.valves}
          decimals={0}
          onChange={(value) => update("valves", value)}
        />
      ) : (
        <ControlCard
          title={t.fields.valves}
          hint={t.configurator.noValvesHint}
        />
      )}

      <OptionPicker
        title={t.fields.aspiration}
        options={aspirationOptions}
        value={config.aspiration}
        onChange={(id) => update("aspiration", id as AspirationId)}
      />

      <OptionPicker
        title={t.fields.transmission}
        options={partOptions("transmission")}
        value={config.transmission}
        onChange={(id) => update("transmission", id)}
      />

      <OptionPicker
        title={t.fields.wheels}
        options={partOptions("wheels")}
        value={config.wheels}
        onChange={(id) => update("wheels", id)}
      />

      <OptionPicker
        title={t.fields.brakes}
        options={partOptions("brakes")}
        value={config.brakes}
        onChange={(id) => update("brakes", id)}
      />

      <OptionPicker
        title={t.fields.steering}
        options={partOptions("steering")}
        value={config.steering}
        onChange={(id) => update("steering", id)}
      />

      <SwitchControl
        title={t.configurator.awd}
        hint={
          isFactoryAwd(car)
            ? t.configurator.awdFactory
            : t.configurator.awdNotFactory
        }
        value={config.awd}
        onChange={(value) => update("awd", value)}
      />

      <SwitchControl
        title={t.configurator.nos}
        hint={t.configurator.nosHint}
        value={config.nos}
        onChange={(value) => update("nos", value)}
      />

      <OutputPanel result={result} factory={factory} />

      <CompatibilityPanel
        warnings={result.warnings}
        params={{
          model: car.info.model,
          aspiration: ct(ASPIRATIONS[config.aspiration].label),
          hp: result.performance.hp,
          maxHP: car.rules.maxHP,
        }}
      />

      <View style={styles.saveBlock}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {t.configurator.buildName}
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={t.configurator.defaultName(car.info.model)}
          placeholderTextColor={theme.textSecondary}
          maxLength={60}
          returnKeyType="done"
          accessibilityLabel={t.configurator.buildName}
          style={[
            styles.input,
            { backgroundColor: theme.surface, color: theme.textPrimary },
          ]}
        />
        <ActionButton
          label={existing ? t.configurator.saveChanges : t.configurator.saveBuild}
          onPress={handleSave}
        />
        <ActionButton
          label={t.configurator.reset}
          variant="secondary"
          onPress={() => setConfig(factoryConfig)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  carRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
  },
  thumb: {
    width: 96,
    height: 64,
    borderRadius: radius.md,
    borderCurve: "continuous",
  },
  carText: {
    flex: 1,
    gap: 2,
  },
  carBrand: {
    ...typography.eyebrow,
  },
  carModel: {
    ...typography.headline,
    fontSize: 22,
  },
  carHint: {
    ...typography.label,
  },
  saveBlock: {
    gap: spacing.md,
  },
  label: {
    ...typography.eyebrow,
    paddingHorizontal: spacing.xs,
  },
  input: {
    ...typography.body,
    borderRadius: radius.md,
    borderCurve: "continuous",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 48,
  },
});

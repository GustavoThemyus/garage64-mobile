import { router } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, StyleSheet } from "react-native";

import { BuildCard } from "@/src/components/BuildCard";
import { EmptyState } from "@/src/components/EmptyState";
import { FilterControl } from "@/src/components/filters/FilterControl";
import { buildBuildFilterModel } from "@/src/components/filters/filterModels";
import { RenameBuildModal } from "@/src/components/RenameBuildModal";
import { useCars } from "@/src/data/CarsProvider";
import {
  BuildFilterCriteria,
  EMPTY_BUILD_FILTERS,
  filterBuilds,
} from "@/src/engine/filterBuilds";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { useBuilds } from "@/src/storage/BuildsProvider";
import { spacing } from "@/src/theme/tokens";
import { Build } from "@/src/types/build";
import { confirmDestructive } from "@/src/utils/confirm";

export default function BuildsScreen() {
  const { cars, getCar } = useCars();
  const { builds, ready, renameBuild, deleteBuild } = useBuilds();
  const [criteria, setCriteria] = useState<BuildFilterCriteria>(EMPTY_BUILD_FILTERS);
  const [renaming, setRenaming] = useState<Build | null>(null);
  const { t, language } = useI18n();

  const sorted = useMemo(
    () => [...builds].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [builds],
  );
  const visible = useMemo(
    () => filterBuilds(sorted, criteria, cars),
    [sorted, criteria, cars],
  );

  const filterModel = buildBuildFilterModel({
    cars,
    builds,
    criteria,
    onChange: setCriteria,
    onClear: () => setCriteria(EMPTY_BUILD_FILTERS),
    resultCount: visible.length,
    t,
    language,
  });

  function handleDelete(build: Build) {
    confirmDestructive(
      t.builds.deleteTitle,
      t.builds.deleteMessage(build.name),
      t.common.delete,
      t.common.cancel,
      () => deleteBuild(build.id),
    );
  }

  // evita piscar o estado vazio enquanto lê do disco
  if (!ready) return null;

  if (builds.length === 0) {
    return (
      <EmptyState
        title={t.builds.emptyTitle}
        message={t.builds.emptyMessage}
      />
    );
  }

  // lista como primeiro filho da tela, como no Catalog
  return (
    <>
      {visible.length === 0 ? (
        <EmptyState
          title={t.builds.noMatchTitle}
          message={t.builds.noMatchMessage}
        />
      ) : (
        <FlatList
          data={visible}
          keyExtractor={(build) => build.id}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <BuildCard
              build={item}
              car={getCar(item.carId)}
              onPress={() =>
                router.push({
                  pathname: "/configurator",
                  params: { buildId: item.id },
                })
              }
              onRename={() => setRenaming(item)}
              onDelete={() => handleDelete(item)}
            />
          )}
        />
      )}

      <FilterControl model={filterModel} />

      <RenameBuildModal
        visible={renaming !== null}
        currentName={renaming?.name ?? ""}
        onSave={(name) => {
          if (renaming) renameBuild(renaming.id, name);
          setRenaming(null);
        }}
        onClose={() => setRenaming(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
});

import { StyleSheet, useWindowDimensions, View } from "react-native";

import { radius, spacing } from "@/src/theme/tokens";
import { Bone, SkeletonGroup } from "./Skeleton";

const rows = (count: number) => Array.from({ length: count }, (_, index) => index);

export function CatalogSkeleton() {
  const { width } = useWindowDimensions();
  const columns = width < 430 ? 2 : width < 650 ? 3 : 4;
  const card = (width - spacing.lg * 2 - (columns - 1) * spacing.md) / columns;

  return (
    <SkeletonGroup style={styles.grid}>
      {rows(columns * 3).map((index) => (
        <View key={index} style={{ width: card, gap: spacing.sm }}>
          <Bone style={{ height: card * 1.2, borderRadius: radius.lg }} />
          <Bone style={styles.line} />
        </View>
      ))}
    </SkeletonGroup>
  );
}

export function CarDetailSkeleton() {
  return (
    <SkeletonGroup style={styles.page}>
      <Bone style={styles.hero} />
      <Bone style={styles.line} />
      <Bone style={styles.title} />
      {rows(5).map((index) => (
        <Bone key={index} style={styles.row} />
      ))}
    </SkeletonGroup>
  );
}

export function ConfiguratorSkeleton() {
  return (
    <SkeletonGroup style={styles.page}>
      <Bone style={styles.title} />
      {rows(4).map((index) => (
        <Bone key={index} style={styles.control} />
      ))}
    </SkeletonGroup>
  );
}

export function BuildsSkeleton() {
  return (
    <SkeletonGroup style={styles.page}>
      {rows(3).map((index) => (
        <Bone key={index} style={styles.build} />
      ))}
    </SkeletonGroup>
  );
}

export function AccountSkeleton() {
  return (
    <SkeletonGroup style={[styles.page, styles.account]}>
      <Bone style={styles.avatar} />
      {rows(3).map((index) => (
        <Bone key={index} style={styles.field} />
      ))}
    </SkeletonGroup>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignContent: "flex-start",
    gap: spacing.md,
    padding: spacing.lg,
    paddingTop: 120,
    overflow: "hidden",
  },
  page: {
    gap: spacing.md,
    padding: spacing.lg,
    paddingTop: 120,
  },
  line: {
    width: "55%",
    height: 16,
  },
  hero: {
    width: "100%",
    aspectRatio: 16 / 10,
    borderRadius: radius.lg,
  },
  title: {
    width: "70%",
    height: 30,
  },
  row: {
    height: 44,
  },
  control: {
    height: 110,
    borderRadius: radius.lg,
  },
  build: {
    height: 150,
    borderRadius: radius.lg,
  },
  account: {
    flex: 0,
    paddingTop: spacing.lg,
    backgroundColor: "transparent",
  },
  avatar: {
    width: 104,
    height: 104,
    alignSelf: "center",
    borderRadius: radius.pill,
  },
  field: {
    height: 48,
  },
});

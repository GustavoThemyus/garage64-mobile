import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useEffect, useRef, useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useI18n } from "@/src/i18n/LanguageProvider";
import { motion } from "@/src/theme/motion";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { setActiveTab, TabName } from "./motion/activeTab";
import { textTransition } from "./motion/transitions";
import { useReduceMotion } from "./motion/useReduceMotion";

const BAR_HEIGHT = 64;
const PADDING = 5;

const TABS = {
  "(catalog)": { label: "catalog", icon: "car-sport-outline" },
  "(builds)": { label: "builds", icon: "construct-outline" },
  "(assistant)": { label: "assistant", icon: "chatbubbles-outline" },
  "(settings)": { label: "settings", icon: "settings-outline" },
} as const;

function useBarOffset() {
  const { bottom } = useSafeAreaInsets();
  return Math.max(bottom - 10, spacing.md);
}

// A barra flutua sobre o conteúdo: este é o espaço que ela ocupa a partir da borda de baixo.
export function useTabBarSpace() {
  return BAR_HEIGHT + useBarOffset() + spacing.sm;
}

// Folga para o fim das listas. No iOS o ajuste automático da rolagem já soma a área do home indicator.
export function useTabBarPadding() {
  const space = useTabBarSpace();
  const { bottom } = useSafeAreaInsets();
  return Platform.OS === "ios" ? space - bottom : space;
}

export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const theme = useTheme();
  const { t } = useI18n();
  const reduce = useReduceMotion();
  const bottom = useBarOffset();
  const [width, setWidth] = useState(0);
  const itemWidth = width / state.routes.length;
  const x = useSharedValue(0);
  const placed = useRef(0);
  const current = state.routes[state.index].name;

  useEffect(() => setActiveTab(current), [current]);

  useEffect(() => {
    if (!itemWidth) return;
    const target = state.index * itemWidth;
    // na primeira medida e quando a largura muda a pílula só se posiciona
    if (reduce || placed.current !== itemWidth) {
      x.value = target;
      placed.current = itemWidth;
    } else {
      x.value = withTiming(target, {
        duration: motion.tabHighlight.duration,
        easing: Easing.bezier(...motion.tabHighlight.curve),
      });
    }
  }, [state.index, itemWidth, reduce, x]);

  const pillStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  return (
    <View style={[styles.wrap, { bottom }]} pointerEvents="box-none">
      <View
        style={[
          styles.bar,
          { backgroundColor: theme.surface, borderColor: theme.border, shadowColor: theme.shadow },
        ]}
        accessibilityRole="tablist"
      >
        <View style={styles.row} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
          {itemWidth ? (
            <Animated.View
              testID="tab-highlight"
              style={[styles.pill, { width: itemWidth, backgroundColor: theme.surfaceElevated }, pillStyle]}
            />
          ) : null}
          {state.routes.map((route, index) => {
            const tab = TABS[route.name as TabName];
            if (!tab) return null;
            const focused = index === state.index;
            const color = focused ? theme.textPrimary : theme.textSecondary;

            return (
              <Pressable
                key={route.key}
                style={styles.item}
                accessibilityRole="tab"
                aria-selected={focused}
                accessibilityLabel={t.tabs[tab.label]}
                onPress={() => {
                  // o evento faz a pilha da aba voltar ao início quando ela já está aberta
                  const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                  if (!focused && !event.defaultPrevented) navigateToTab(route.key);
                }}
              >
                <Ionicons name={tab.icon} size={24} color={color} />
                <Animated.Text
                  style={[styles.label, { color, fontWeight: focused ? "700" : "500" }, textTransition]}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.3}
                >
                  {t.tabs[tab.label]}
                </Animated.Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    alignItems: "center",
  },
  bar: {
    width: "100%",
    maxWidth: 520,
    height: BAR_HEIGHT,
    padding: PADDING,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
  row: {
    flex: 1,
    flexDirection: "row",
  },
  pill: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: radius.pill,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  label: {
    ...typography.caption,
    fontSize: 12,
  },
});

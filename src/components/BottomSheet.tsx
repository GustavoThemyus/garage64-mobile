import { ReactNode, useCallback, useEffect, useState } from "react";
import {
  BackHandler,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useI18n } from "@/src/i18n/LanguageProvider";
import { motion } from "@/src/theme/motion";
import { radius, spacing } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { useReduceMotion } from "./motion/useReduceMotion";

type BottomSheetProps = {
  visible: boolean;
  // toque no fundo ou botão voltar do Android; quem usa decide pondo visible em false
  onClose: () => void;
  // depois que a folha terminou de descer
  onClosed?: () => void;
  // sem Modal: para quando a própria rota já é transparente e cobre a tela
  inline?: boolean;
  children: ReactNode;
};

const timing = ({ duration, curve }: { duration: number; curve: readonly [number, number, number, number] }) => ({
  duration,
  easing: Easing.bezier(...curve),
});

export function BottomSheet({ visible, onClose, onClosed, inline = false, children }: BottomSheetProps) {
  const theme = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const reduce = useReduceMotion();
  const window = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const [laidOut, setLaidOut] = useState(false);
  const height = useSharedValue(window.height);
  // 0 é fora da tela, 1 é aberta
  const rise = useSharedValue(0);
  const dim = useSharedValue(0);

  if (visible && !mounted) setMounted(true);

  const finish = useCallback(() => {
    setMounted(false);
    setLaidOut(false);
    onClosed?.();
  }, [onClosed]);

  useEffect(() => {
    if (!mounted || !laidOut) return;
    if (visible) {
      rise.value = reduce ? 1 : withTiming(1, timing(motion.sheetRise));
      dim.value = withTiming(1, timing(motion.sheetBackdrop));
      return;
    }
    if (!reduce) rise.value = withTiming(0, timing(motion.sheetClose));
    dim.value = withTiming(0, timing(motion.sheetClose));
    const timer = setTimeout(finish, motion.sheetClose.duration);
    return () => clearTimeout(timer);
  }, [visible, mounted, laidOut, reduce, rise, dim, finish]);

  // a rota transparente não tem o onRequestClose do Modal
  useEffect(() => {
    if (!inline || !visible) return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [inline, visible, onClose]);

  const dimStyle = useAnimatedStyle(() => ({ opacity: dim.value }));
  const riseStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - rise.value) * height.value }],
  }));

  if (!mounted) return null;

  const content = (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.fill}
    >
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: theme.scrim }, dimStyle]}>
        <Pressable style={styles.fill} onPress={onClose} accessibilityLabel={t.common.close} />
      </Animated.View>
      <View style={[styles.anchor, { paddingTop: insets.top + spacing.xl }]} pointerEvents="box-none">
        <Animated.View
          testID="bottom-sheet"
          onLayout={(event) => {
            height.value = event.nativeEvent.layout.height;
            setLaidOut(true);
          }}
          style={[
            styles.sheet,
            { backgroundColor: theme.background, paddingBottom: Math.max(insets.bottom, spacing.lg) },
            riseStyle,
          ]}
        >
          {children}
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );

  if (inline) return content;

  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose}>
      {content}
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  anchor: {
    ...StyleSheet.absoluteFill,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  sheet: {
    width: "100%",
    maxWidth: 560,
    maxHeight: "100%",
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    borderCurve: "continuous",
    overflow: "hidden",
  },
});

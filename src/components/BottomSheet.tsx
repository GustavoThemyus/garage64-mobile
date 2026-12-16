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
import Animated, { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSheetMotion } from "@/src/components/motion/useSheetMotion";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { motion } from "@/src/theme/motion";
import { radius, spacing } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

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

export function BottomSheet({ visible, onClose, onClosed, inline = false, children }: BottomSheetProps) {
  const theme = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const window = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const [laidOut, setLaidOut] = useState(false);
  if (visible && !mounted) setMounted(true);

  const finish = useCallback(() => {
    setMounted(false);
    setLaidOut(false);
    onClosed?.();
  }, [onClosed]);

  const { dimStyle, riseStyle, setHeight } = useSheetMotion(visible, mounted && laidOut, reduce, window.height);

  // fecha de verdade depois de a folha descer
  useEffect(() => {
    if (!mounted || !laidOut || visible) return;
    const timer = setTimeout(finish, motion.sheetClose.duration);
    return () => clearTimeout(timer);
  }, [visible, mounted, laidOut, finish]);

  // a rota transparente não tem o onRequestClose do Modal
  useEffect(() => {
    if (!inline || !visible) return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [inline, visible, onClose]);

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
            setHeight(event.nativeEvent.layout.height);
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

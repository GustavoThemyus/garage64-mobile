import { ReactNode } from "react";
import { Modal, StyleSheet, View } from "react-native";

import { useTheme } from "@/src/theme/useTheme";

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

// Folha do sistema: sobe, desce e fecha no arrasto como o iOS faz.
export function BottomSheet({ visible, onClose, children }: BottomSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.sheet, { backgroundColor: theme.background }]}>{children}</View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
  },
});

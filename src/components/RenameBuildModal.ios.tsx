import { useEffect } from "react";
import { Alert } from "react-native";

import { useI18n } from "@/src/i18n/LanguageProvider";

type RenameBuildModalProps = {
  visible: boolean;
  currentName: string;
  onSave: (name: string) => void;
  onClose: () => void;
};

// Alerta do sistema com campo de texto.
export function RenameBuildModal({ visible, currentName, onSave, onClose }: RenameBuildModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!visible) return;
    Alert.prompt(
      t.builds.renameTitle,
      undefined,
      [
        { text: t.common.cancel, style: "cancel", onPress: onClose },
        {
          text: t.common.save,
          onPress: (name?: string) => (name?.trim() ? onSave(name) : onClose()),
        },
      ],
      "plain-text",
      currentName,
    );
    // o alerta abre uma vez por pedido; os callbacks mudam a cada render
  }, [visible]);

  return null;
}

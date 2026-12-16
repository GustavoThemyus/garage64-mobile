import { Switch } from "react-native";

import { useTheme } from "@/src/theme/useTheme";

type ToggleProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  accessibilityLabel: string;
};

// Interruptor do sistema (Liquid Glass no iOS 26+).
export function Toggle({ value, onChange, accessibilityLabel }: ToggleProps) {
  const theme = useTheme();

  return (
    <Switch
      value={value}
      onValueChange={onChange}
      trackColor={{ true: theme.accent }}
      accessibilityLabel={accessibilityLabel}
    />
  );
}

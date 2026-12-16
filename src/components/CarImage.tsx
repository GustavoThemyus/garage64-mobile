import { Image } from "expo-image";
import { useState } from "react";
import { ImageStyle, StyleProp } from "react-native";

import { smallImageUrl } from "@/src/data/imageUrl";
import { useTheme } from "@/src/theme/useTheme";

type CarImageProps = {
  url: string;
  // a foto grande do detalhe usa a original
  full?: boolean;
  style: StyleProp<ImageStyle>;
};

// Com cache em disco e memória. O fundo cinza faz o papel de skeleton enquanto a foto chega.
export function CarImage({ url, full = false, style }: CarImageProps) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  // se a versão menor sumir do site, a original ainda serve
  const source = full || failed ? url : smallImageUrl(url);

  return (
    <Image
      source={source}
      style={[{ backgroundColor: theme.surfaceElevated }, style]}
      contentFit="cover"
      cachePolicy="memory-disk"
      recyclingKey={url}
      onError={() => setFailed(true)}
    />
  );
}

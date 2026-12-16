import { Image } from "expo-image";
import { useState } from "react";
import { ImageStyle, StyleProp } from "react-native";

import { imageUrl } from "@/src/data/imageUrl";
import { useTheme } from "@/src/theme/useTheme";

type CarImageProps = {
  url: string;
  // destaque do detalhe: versão maior, com a do card (já em cache) enquanto ela chega
  full?: boolean;
  style: StyleProp<ImageStyle>;
};

// Com cache em disco e memória. O fundo cinza faz o papel de skeleton enquanto a foto chega.
export function CarImage({ url, full = false, style }: CarImageProps) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  // se a versão menor sumir do site, a original ainda serve
  const source = failed ? url : imageUrl(url, full ? "large" : "small");

  return (
    <Image
      source={source}
      style={[{ backgroundColor: theme.surfaceElevated }, style]}
      contentFit="cover"
      placeholder={full ? imageUrl(url, "small") : undefined}
      placeholderContentFit="cover"
      cachePolicy="memory-disk"
      recyclingKey={url}
      onError={() => setFailed(true)}
    />
  );
}

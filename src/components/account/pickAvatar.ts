import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { launchImageLibraryAsync } from "expo-image-picker";

const SIZE = 512;

// Abre a galeria e devolve a foto quadrada em JPEG de 512 px, ou null se a pessoa cancelar.
export async function pickAvatar(): Promise<ArrayBuffer | null> {
  const result = await launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });
  if (result.canceled) return null;

  // a web ignora o recorte da galeria, então o quadrado central é cortado aqui
  const { uri, width, height } = result.assets[0];
  const side = Math.min(width, height);
  const image = await ImageManipulator.manipulate(uri)
    .crop({
      originX: Math.floor((width - side) / 2),
      originY: Math.floor((height - side) / 2),
      width: side,
      height: side,
    })
    .resize({ width: SIZE, height: SIZE })
    .renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.8 });

  const response = await fetch(saved.uri);
  return response.arrayBuffer();
}

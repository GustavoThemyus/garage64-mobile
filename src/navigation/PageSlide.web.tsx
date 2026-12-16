import { useNavigation } from "expo-router";
import { HeaderBackButton } from "expo-router/react-navigation";
import { ComponentRef, ReactNode, useLayoutEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";

import { bezier } from "@/src/components/motion/css";
import { motion } from "@/src/theme/motion";

const OUT = { transform: "translateX(100%)" };
const IN = { transform: "translateX(0)" };

// O card (header e conteúdo) é o antepassado com willChange, definido em useStackTransition.web.ts.
function findCard(element: HTMLElement | null) {
  while (element && element.style.willChange !== "transform") element = element.parentElement;
  return element;
}

// Entrada e saída das telas internas pela Web Animations API, que não depende da thread do JavaScript.
// A saída é do botão voltar do header: o voltar do navegador já troca o endereço e não dá pra adiar.
export function PageSlide({ children }: { children: ReactNode }) {
  const navigation = useNavigation();
  const ref = useRef<ComponentRef<typeof View>>(null);
  const leaving = useRef(false);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const card = () => findCard(ref.current as unknown as HTMLElement);
    const timing = { duration: motion.page.duration, easing: bezier(motion.page) };
    if (!reduce) card()?.animate([OUT, IN], timing);

    const leave = () => {
      const element = card();
      if (leaving.current) return;
      if (reduce || !element) return navigation.goBack();
      leaving.current = true;
      element.animate([IN, OUT], { ...timing, fill: "forwards" }).onfinish = () => navigation.goBack();
    };

    navigation.setOptions({
      headerLeft: (props: object) => <HeaderBackButton {...props} href={undefined} onPress={leave} />,
    });
  }, []);

  return (
    <View ref={ref} style={styles.fill}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});

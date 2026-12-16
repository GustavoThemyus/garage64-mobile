import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

// "Reduzir movimento" do aparelho (na web, prefers-reduced-motion), acompanhando mudanças com o app aberto.
export function useReduceMotion(): boolean {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (alive) setReduce(value);
    });
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce);
    return () => {
      alive = false;
      subscription.remove();
    };
  }, []);

  return reduce;
}

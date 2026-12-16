import { useEffect, useState } from "react";

// Vira true só depois de o navegador desenhar o estado inicial; sem isso não há de onde a transição partir.
export function useShownAfterPaint(active: boolean, initial = false) {
  const [shown, setShown] = useState(initial);

  if (!active && shown) setShown(false);

  useEffect(() => {
    if (!active) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setShown(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return shown;
}

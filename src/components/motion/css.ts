import { motion } from "@/src/theme/motion";

export const bezier = ({ curve }: { curve: readonly number[] }) => `cubic-bezier(${curve.join(", ")})`;

// Transição do próprio navegador: roda fora da thread do JavaScript, então o app ocupado não a trava.
export function transition(properties: string, spec: (typeof motion)[keyof typeof motion]) {
  return {
    transitionProperty: properties,
    transitionDuration: `${spec.duration}ms`,
    transitionTimingFunction: bezier(spec),
  } as object;
}

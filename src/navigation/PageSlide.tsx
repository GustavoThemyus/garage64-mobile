import { ReactNode } from "react";

// No Android a própria pilha anima. A versão web está em PageSlide.web.tsx.
export function PageSlide({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

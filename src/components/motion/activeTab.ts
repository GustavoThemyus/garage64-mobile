import { useSyncExternalStore } from "react";

export type TabName = "(catalog)" | "(builds)" | "(assistant)" | "(settings)";

// Qual aba está na tela. A barra publica e as telas leem: o foco da rota não serve, porque também muda
// ao voltar de uma tela interna, e ali o conteúdo não deve se mexer.
let active: string = "(catalog)";
let switched = false;
const listeners = new Set<() => void>();

export function setActiveTab(name: string) {
  if (name === active) return;
  active = name;
  switched = true;
  listeners.forEach((listener) => listener());
}

// depois da primeira troca, uma tela que monta (primeira visita) também entra animando
export const hasSwitchedTabs = () => switched;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useIsActiveTab(name: TabName): boolean {
  return useSyncExternalStore(subscribe, () => active === name, () => active === name);
}

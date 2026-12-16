export type TabName = "(catalog)" | "(builds)" | "(assistant)" | "(settings)";

// Qual aba está na tela. A barra publica e as telas escutam: o foco da rota não serve, porque também muda
// ao voltar de uma tela interna, e ali o conteúdo não deve se mexer. Sem estado do React, pra trocar de aba
// não renderizar tela nenhuma de novo.
let active: string = "(catalog)";
let switched = false;
const listeners = new Set<() => void>();

export function setActiveTab(name: string) {
  if (name === active) return;
  active = name;
  switched = true;
  listeners.forEach((listener) => listener());
}

export const getActiveTab = () => active;

// depois da primeira troca, uma tela que monta (primeira visita) também entra animando
export const hasSwitchedTabs = () => switched;

export function onTabChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

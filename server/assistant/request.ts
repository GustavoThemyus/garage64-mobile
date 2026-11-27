export type Turn = { role: "user" | "assistant"; text: string };

export const MAX_TURNS = 20;
export const MAX_TEXT = 2000;
const MAX_BODY = 100_000;

function isTurn(value: unknown): value is Turn {
  if (typeof value !== "object" || value === null) return false;
  const turn = value as Record<string, unknown>;
  return (
    (turn.role === "user" || turn.role === "assistant") &&
    typeof turn.text === "string" &&
    turn.text.trim().length > 0
  );
}

// Devolve null para corpo inválido. A mensagem nova precisa caber no limite; o histórico antigo é
// só cortado, porque o app reenvia a conversa inteira e uma resposta longa não pode travar o chat.
export function parseRequest(raw: string): Turn[] | null {
  if (raw.length > MAX_BODY) return null;
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return null;
  }
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || !messages.every(isTurn)) return null;

  const last = messages.at(-1);
  if (!last || last.role !== "user" || last.text.length > MAX_TEXT) return null;

  const recent = messages.slice(-MAX_TURNS);
  const start = recent.findIndex((turn) => turn.role === "user");
  return recent
    .slice(start)
    .map(({ role, text }) => ({ role, text: text.slice(0, MAX_TEXT) }));
}

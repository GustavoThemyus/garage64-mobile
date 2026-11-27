import { SYSTEM_PROMPT } from "./prompt";
import { Turn } from "./request";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";
const API_REVISION = "2026-05-20";
export const DEFAULT_MODEL = "gemini-3.5-flash-lite";
// o app desiste em 30 s
const TIMEOUT_MS = 25_000;

type Options = { apiKey: string; model?: string; fetch: typeof fetch };

export function toInput(turns: Turn[]) {
  return turns.map(({ role, text }) => ({
    type: role === "user" ? "user_input" : "model_output",
    content: [{ type: "text", text }],
  }));
}

// Junta o texto dos passos de saída do modelo; outros passos (raciocínio) ficam de fora.
export function readReply(data: unknown): string | null {
  const response = data as {
    output_text?: unknown;
    steps?: { type?: string; content?: { type?: string; text?: unknown }[] }[];
  } | null;
  if (typeof response?.output_text === "string" && response.output_text.trim()) {
    return response.output_text.trim();
  }
  if (!Array.isArray(response?.steps)) return null;
  const text = response.steps
    .filter((step) => step.type === "model_output")
    .flatMap((step) => step.content ?? [])
    .map((part) => (typeof part.text === "string" ? part.text : ""))
    .join("")
    .trim();
  return text || null;
}

export async function askGemini(turns: Turn[], options: Options): Promise<string> {
  const response = await options.fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": options.apiKey,
      "Api-Revision": API_REVISION,
    },
    body: JSON.stringify({
      model: options.model || DEFAULT_MODEL,
      system_instruction: SYSTEM_PROMPT,
      input: toInput(turns),
      // o histórico vem do app a cada pergunta; nada fica guardado no Google como conversa
      store: false,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Gemini ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  const reply = readReply(await response.json());
  if (!reply) throw new Error("Gemini answered without text");
  return reply;
}

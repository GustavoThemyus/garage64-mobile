import { buildSystemPrompt } from "./prompt";
import { Turn } from "./request";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";
const API_REVISION = "2026-05-20";
// A soma dos dois tempos, da cota (5 s) e do nome (3 s) precisa caber nos 45 s que o app espera.
export const PRIMARY = { model: "gemini-3.6-flash", timeoutMs: 18_000 };
// reserva pra quando o principal estiver sem vaga, lento ou com o limite gratuito esgotado
export const FALLBACK = { model: "gemini-3.5-flash-lite", timeoutMs: 12_000 };
// o padrão do flash-lite é "minimal"; "medium" erra menos em contas e comparações
const THINKING_LEVEL = "medium";

type Options = {
  apiKey: string;
  model?: string;
  fetch: typeof fetch;
  log?: (error: unknown) => void;
  userName?: string | null;
};

function toInput(turns: Turn[]) {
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

async function askModel(
  turns: Turn[],
  { model, timeoutMs }: { model: string; timeoutMs: number },
  options: Options,
): Promise<string> {
  const response = await options.fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": options.apiKey,
      "Api-Revision": API_REVISION,
    },
    body: JSON.stringify({
      model,
      system_instruction: buildSystemPrompt(new Date(), options.userName),
      input: toInput(turns),
      generation_config: { thinking_level: THINKING_LEVEL },
      // o histórico vem do app a cada pergunta; nada fica guardado no Google como conversa
      store: false,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`${model} ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  const reply = readReply(await response.json());
  if (!reply) throw new Error(`${model} answered without text`);
  return reply;
}

export async function askGemini(turns: Turn[], options: Options): Promise<string> {
  const primary = { ...PRIMARY, model: options.model || PRIMARY.model };
  try {
    return await askModel(turns, primary, options);
  } catch (error) {
    if (primary.model === FALLBACK.model) throw error;
    options.log?.(error);
    return askModel(turns, FALLBACK, options);
  }
}

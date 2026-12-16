import { en } from "../i18n/en";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  isError?: boolean;
};

export type AssistantFailure = keyof typeof en.assistant.errors;

export class AssistantUnavailableError extends Error {
  constructor(readonly reason: AssistantFailure) {
    super(en.assistant.errors[reason]);
    this.name = "AssistantUnavailableError";
  }
}

export interface AssistantService {
  sendMessage(history: ChatMessage[], text: string): Promise<string>;
}

export const offlineAssistantService: AssistantService = {
  async sendMessage() {
    throw new AssistantUnavailableError("offline");
  },
};

const REQUEST_TIMEOUT_MS = 45_000;

// Contrato da API (docs/deploy.md, seção 5): POST {EXPO_PUBLIC_API_URL}/api/assistant
//   cabeçalho Authorization: Bearer <token da sessão do Supabase>
//   corpo     { messages: [{ role: "user" | "assistant", text }] }, o histórico em ordem terminando na mensagem nova
//   resposta  200 { reply: string }; 429 é limite diário; qualquer outro status é erro
export function createHttpAssistantService(
  baseUrl: string,
  getToken?: () => Promise<string>,
): AssistantService {
  return {
    async sendMessage(history, text) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const token = await getToken?.();
        const response = await fetch(`${baseUrl}/api/assistant`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            messages: [
              ...history
                .filter((message) => !message.isError)
                .map(({ role, text: content }) => ({ role, text: content })),
              { role: "user", text },
            ],
          }),
          signal: controller.signal,
        });

        if (response.status === 429) {
          throw new AssistantUnavailableError("limit");
        }
        if (!response.ok) {
          throw new AssistantUnavailableError("failed");
        }

        const data: unknown = await response.json();
        const reply =
          typeof data === "object" && data !== null
            ? (data as { reply?: unknown }).reply
            : undefined;
        if (typeof reply !== "string" || reply.length === 0) {
          throw new AssistantUnavailableError("unreadable");
        }
        return reply;
      } catch (error) {
        if (error instanceof AssistantUnavailableError) throw error;
        throw new AssistantUnavailableError("network");
      } finally {
        clearTimeout(timeout);
      }
    },
  };
}

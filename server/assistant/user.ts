type Options = {
  supabaseUrl: string;
  supabaseKey: string;
  token: string;
  fetch: typeof fetch;
};

const MAX_NAME = 30;

// O nome é digitado pela própria pessoa e entra na instrução do modelo: só a primeira palavra, só letras,
// hífen e apóstrofo, e curta. Assim não dá pra escrever uma ordem pro modelo no campo de nome.
export function firstName(name: unknown): string | null {
  if (typeof name !== "string") return null;
  const first = name.trim().split(/\s+/)[0] ?? "";
  const safe = first.replace(/[^\p{L}\p{M}'’-]/gu, "").slice(0, MAX_NAME);
  return /\p{L}/u.test(safe) ? safe : null;
}

// Vem do banco, não do corpo do pedido. Falhar aqui não impede a resposta; convidado não tem nome.
export async function readFirstName(options: Options): Promise<string | null> {
  try {
    const response = await options.fetch(`${options.supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: options.supabaseKey,
        Authorization: `Bearer ${options.token}`,
      },
      signal: AbortSignal.timeout(3_000),
    });
    if (!response.ok) return null;
    const user = (await response.json()) as {
      is_anonymous?: boolean;
      user_metadata?: { name?: unknown };
    };
    return user.is_anonymous ? null : firstName(user.user_metadata?.name);
  } catch {
    return null;
  }
}

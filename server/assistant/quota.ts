type Options = {
  supabaseUrl: string;
  supabaseKey: string;
  token: string;
  fetch: typeof fetch;
};

export type QuotaResult = "ok" | "unauthorized" | "exceeded";

// A própria chamada valida o token: a função do banco só executa para usuário autenticado
// (supabase/migrations/0002_assistant_quota.sql) e conta o uso de quem chamou.
export async function consumeQuota(options: Options): Promise<QuotaResult> {
  const response = await options.fetch(
    `${options.supabaseUrl}/rest/v1/rpc/consume_assistant_quota`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: options.supabaseKey,
        Authorization: `Bearer ${options.token}`,
      },
      body: "{}",
      signal: AbortSignal.timeout(5_000),
    },
  );

  if (response.status === 401 || response.status === 403) return "unauthorized";
  if (!response.ok) {
    throw new Error(`Quota ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  return (await response.json()) === true ? "ok" : "exceeded";
}

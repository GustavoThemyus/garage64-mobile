import { askGemini } from "./gemini";
import { consumeQuota } from "./quota";
import { parseRequest } from "./request";
import { readFirstName } from "./user";

type Dependencies = {
  env: Record<string, string | undefined>;
  fetch: typeof fetch;
  log?: (error: unknown) => void;
};

// CORS só importa para navegadores; o app nativo não envia Origin.
const ALLOWED_ORIGINS = [
  /^https:\/\/garage64-mobile\.vercel\.app$/,
  /^http:\/\/localhost(:\d+)?$/,
];

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin");
  if (!origin || !ALLOWED_ORIGINS.some((pattern) => pattern.test(origin))) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    Vary: "Origin",
  };
}

export function createAssistantHandler({ env, fetch, log = console.error }: Dependencies) {
  return async function handle(request: Request): Promise<Response> {
    const headers = corsHeaders(request);
    const reply = (status: number, body: object) =>
      Response.json(body, { status, headers });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return reply(405, { error: "method_not_allowed" });

    const apiKey = env.GEMINI_API_KEY;
    const supabaseUrl = env.EXPO_PUBLIC_SUPABASE_URL;
    const supabaseKey = env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
    if (!apiKey || !supabaseUrl || !supabaseKey) {
      log("Assistant not configured: missing environment variables");
      return reply(503, { error: "not_configured" });
    }

    const token = request.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
    if (!token) return reply(401, { error: "unauthorized" });

    const turns = parseRequest(await request.text());
    if (!turns) return reply(400, { error: "invalid_request" });

    // o erro detalhado vai só para o log do servidor
    try {
      const quota = await consumeQuota({ supabaseUrl, supabaseKey, token, fetch });
      if (quota === "unauthorized") return reply(401, { error: "unauthorized" });
      if (quota === "exceeded") return reply(429, { error: "quota_exceeded" });

      const userName = await readFirstName({ supabaseUrl, supabaseKey, token, fetch });
      const options = { apiKey, model: env.GEMINI_MODEL, fetch, log, userName };
      const answer = await askGemini(turns, options);
      return reply(200, { reply: answer });
    } catch (error) {
      log(error);
      return reply(502, { error: "upstream_failed" });
    }
  };
}

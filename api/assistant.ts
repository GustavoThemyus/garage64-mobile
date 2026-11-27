// Função da Vercel: POST /api/assistant. A lógica fica em server/assistant (testada por verify:engine).
import { createAssistantHandler } from "../server/assistant/handler";

const handle = createAssistantHandler({ env: process.env, fetch });

export function POST(request: Request) {
  return handle(request);
}

export function OPTIONS(request: Request) {
  return handle(request);
}

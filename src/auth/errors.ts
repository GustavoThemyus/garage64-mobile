import { en } from "../i18n/en";

export type ErrorKey = keyof typeof en.errors;

// Erro que a tela sabe explicar: carrega a chave do texto, que sai no idioma escolhido.
export class AccountError extends Error {
  constructor(readonly key: ErrorKey) {
    super(en.errors[key]);
    this.name = "AccountError";
  }
}

export function errorKey(error: unknown): ErrorKey {
  if (error instanceof AccountError) return error.key;
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" && Object.hasOwn(en.errors, code) ? (code as ErrorKey) : "generic";
}

// Erro com texto pronto pra tela.
export class AccountError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AccountError";
  }
}

const MESSAGES: Record<string, string> = {
  invalid_credentials: "Wrong e-mail or password.",
  user_already_exists: "This e-mail is already registered. Sign in instead.",
  email_exists: "This e-mail is already registered. Sign in instead.",
  weak_password: "This password is too weak. Choose a longer one.",
  same_password: "The new password must be different from the current one.",
  email_address_invalid: "This e-mail address was not accepted.",
  email_address_not_authorized:
    "This project cannot send e-mail yet, so this change could not be completed.",
  over_request_rate_limit: "Too many attempts. Wait a few minutes and try again.",
};

export function errorMessage(error: unknown): string {
  if (error instanceof AccountError) return error.message;
  const code = (error as { code?: unknown } | null)?.code;
  if (typeof code === "string" && MESSAGES[code]) return MESSAGES[code];
  return "Something went wrong. Check your connection and try again.";
}

import type { ErrorKey } from "./errors";
import { cleanName } from "./names";

export const MIN_PASSWORD = 8;
const MAX_PASSWORD = 72;

// Cada função devolve a chave do texto de erro, ou null quando o valor serve.
export function nameError(name: string): ErrorKey | null {
  const length = cleanName(name).length;
  return length >= 2 && length <= 60 ? null : "invalidName";
}

export function emailError(email: string): ErrorKey | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? null
    : "invalidEmail";
}

export function passwordError(password: string): ErrorKey | null {
  return password.length >= MIN_PASSWORD && password.length <= MAX_PASSWORD
    ? null
    : "invalidPassword";
}

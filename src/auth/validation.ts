import { cleanName } from "./names";

export const MIN_PASSWORD = 8;
const MAX_PASSWORD = 72;

// Cada função devolve a mensagem de erro, ou null quando o valor serve.
export function nameError(name: string): string | null {
  const length = cleanName(name).length;
  return length >= 2 && length <= 60 ? null : "Enter a name with 2 to 60 characters.";
}

export function emailError(email: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? null
    : "Enter a valid e-mail address.";
}

export function passwordError(password: string): string | null {
  return password.length >= MIN_PASSWORD && password.length <= MAX_PASSWORD
    ? null
    : `Use a password with ${MIN_PASSWORD} to ${MAX_PASSWORD} characters.`;
}

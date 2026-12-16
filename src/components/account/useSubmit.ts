import { useState } from "react";

import { errorKey } from "@/src/auth/errors";
import { useI18n } from "@/src/i18n/LanguageProvider";

export type SubmitState = {
  pending: boolean;
  error: string | null;
  done: string | null;
  submit: (action: () => Promise<void>, success?: string) => Promise<boolean>;
};

// Estado comum dos formulários da conta: um envio por vez, com a mensagem de erro ou de sucesso.
export function useSubmit(): SubmitState {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const { t } = useI18n();

  async function submit(action: () => Promise<void>, success?: string) {
    if (pending) return false;
    setPending(true);
    setError(null);
    setDone(null);
    try {
      await action();
      setDone(success ?? null);
      return true;
    } catch (failure) {
      setError(t.errors[errorKey(failure)]);
      return false;
    } finally {
      setPending(false);
    }
  }

  return { pending, error, done, submit };
}

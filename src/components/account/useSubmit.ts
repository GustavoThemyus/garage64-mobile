import { useState } from "react";

import { errorMessage } from "@/src/auth/errors";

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
      setError(errorMessage(failure));
      return false;
    } finally {
      setPending(false);
    }
  }

  return { pending, error, done, submit };
}

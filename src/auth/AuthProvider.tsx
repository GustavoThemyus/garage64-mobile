import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { hasSupabase } from "../config/env";
import { buildsRepository } from "../data/repositories";
import { supabaseAuthGateway, toAccount } from "../supabase/authGateway";
import { getSupabase } from "../supabase/client";
import { AccountActions, createAccountActions } from "./accountActions";
import { Account } from "./types";

// "unavailable": o app está sem Supabase e não existe conta.
export type AuthStatus = "unavailable" | "loading" | "guest" | "member";

type AuthContextValue = {
  status: AuthStatus;
  account: Account | null;
  // muda quando os dados na tela passam a ser de outra pessoa ou precisam ser relidos
  sessionKey: string;
  actions: AccountActions;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const rawActions = createAccountActions(supabaseAuthGateway, buildsRepository);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(hasSupabase);
  const [revision, setRevision] = useState(0);
  // Durante uma ação a sessão passa por estados intermediários que a tela não deve mostrar.
  const busy = useRef(false);

  useEffect(() => {
    if (!hasSupabase) return;
    const { data } = getSupabase().auth.onAuthStateChange((_event, session) => {
      if (busy.current) return;
      setAccount(session ? toAccount(session.user) : null);
    });

    supabaseAuthGateway
      .ensureGuest()
      .catch(() => {})
      .then(() => supabaseAuthGateway.current())
      .then(setAccount)
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => data.subscription.unsubscribe();
  }, []);

  const run = useCallback(async (action: () => Promise<void>, reload: boolean) => {
    busy.current = true;
    try {
      await action();
    } finally {
      busy.current = false;
      // mesmo com erro a sessão pode ter mudado
      setAccount(await supabaseAuthGateway.current().catch(() => null));
      if (reload) setRevision((value) => value + 1);
    }
  }, []);

  const actions = useMemo<AccountActions>(
    () => ({
      createAccount: (...args) => run(() => rawActions.createAccount(...args), true),
      signIn: (...args) => run(() => rawActions.signIn(...args), true),
      signOut: () => run(() => rawActions.signOut(), true),
      deleteAccount: () => run(() => rawActions.deleteAccount(), true),
      changeName: (...args) => run(() => rawActions.changeName(...args), false),
      changeEmail: (...args) => run(() => rawActions.changeEmail(...args), false),
      changePassword: (...args) => run(() => rawActions.changePassword(...args), false),
      setAvatar: (...args) => run(() => rawActions.setAvatar(...args), false),
      removeAvatar: () => run(() => rawActions.removeAvatar(), false),
    }),
    [run],
  );

  const status: AuthStatus = !hasSupabase
    ? "unavailable"
    : loading
      ? "loading"
      : account && !account.anonymous
        ? "member"
        : "guest";

  const value = useMemo(
    () => ({
      status,
      account,
      sessionKey: `${account?.id ?? "none"}:${revision}`,
      actions,
    }),
    [status, account, revision, actions],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

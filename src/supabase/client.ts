import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

import { env, hasSupabase } from "../config/env";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!hasSupabase) throw new Error("Supabase is not configured");
  client ??= createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      storage: AsyncStorage,
      persistSession: true,
      autoRefreshToken: true,
      // o app não usa links de login, e na web o parse da URL só atrapalharia o roteador
      detectSessionInUrl: false,
    },
  });
  return client;
}

let signingIn: Promise<string> | null = null;

// Devolve o usuário da sessão; sem sessão, entra como anônimo (docs/deploy.md, seção 4). O id não é
// guardado aqui porque muda quando a pessoa entra ou sai de uma conta.
export async function ensureUserId(): Promise<string> {
  const supabase = getSupabase();
  const { data, error } = await supabase.auth.getSession();
  if (data.session) return data.session.user.id;
  // sem rede pra renovar o token: falhar é melhor que trocar a pessoa por um convidado
  if (error) throw error;

  // chamadas simultâneas esperam o mesmo login, senão cada uma criaria um usuário
  signingIn ??= (async () => {
    const { data: signedIn, error: failure } = await supabase.auth.signInAnonymously();
    if (failure || !signedIn.user) {
      throw failure ?? new Error("Anonymous sign-in failed");
    }
    return signedIn.user.id;
  })().finally(() => {
    signingIn = null;
  });
  return signingIn;
}

// getSession renova o token vencido antes de devolver.
export async function getAccessToken(): Promise<string> {
  await ensureUserId();
  const { data, error } = await getSupabase().auth.getSession();
  if (!data.session) throw error ?? new Error("No session");
  return data.session.access_token;
}

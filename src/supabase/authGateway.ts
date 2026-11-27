import { User } from "@supabase/supabase-js";

import { Account, AuthGateway } from "../auth/types";
import { AccountError } from "../auth/errors";
import { ensureUserId, getSupabase } from "./client";

const BUCKET = "avatars";

export function toAccount(user: User): Account {
  const { name, avatar_url: avatarUrl } = user.user_metadata ?? {};
  return {
    id: user.id,
    anonymous: user.is_anonymous ?? false,
    email: user.email ?? "",
    name: typeof name === "string" ? name : "",
    avatarUrl: typeof avatarUrl === "string" && avatarUrl ? avatarUrl : null,
  };
}

export const supabaseAuthGateway: AuthGateway = {
  async current() {
    const { data } = await getSupabase().auth.getSession();
    return data.session ? toAccount(data.session.user) : null;
  },
  async ensureGuest() {
    await ensureUserId();
  },
  async update(changes) {
    const { data, error } = await getSupabase().auth.updateUser(changes);
    if (error) throw error;
    return toAccount(data.user);
  },
  async refresh() {
    const { error } = await getSupabase().auth.refreshSession();
    if (error) throw error;
  },
  async signUp(name, email, password) {
    const { data, error } = await getSupabase().auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) throw error;
    if (!data.session || !data.user) {
      throw new AccountError("Check your e-mail to confirm the account.");
    }
    return toAccount(data.user);
  },
  async signIn(email, password) {
    const { data, error } = await getSupabase().auth.signInWithPassword({ email, password });
    if (error) throw error;
    return toAccount(data.user);
  },
  async signOut() {
    // "local" encerra só este aparelho
    const { error } = await getSupabase().auth.signOut({ scope: "local" });
    if (error) throw error;
  },
  async uploadAvatar(userId, image) {
    const storage = getSupabase().storage.from(BUCKET);
    // nome novo a cada envio pra nenhuma imagem antiga vir do cache
    const path = `${userId}/avatar-${Date.now()}.jpg`;
    const { error } = await storage.upload(path, image, { contentType: "image/jpeg" });
    if (error) throw error;
    return { url: storage.getPublicUrl(path).data.publicUrl, path };
  },
  async removeAvatars(userId, keepPath) {
    const storage = getSupabase().storage.from(BUCKET);
    const { data, error } = await storage.list(userId);
    if (error) throw error;
    const paths = data
      .map((file) => `${userId}/${file.name}`)
      .filter((path) => path !== keepPath);
    if (paths.length === 0) return;
    const removed = await storage.remove(paths);
    if (removed.error) throw removed.error;
  },
  async deleteAccount() {
    const { error } = await getSupabase().rpc("delete_account");
    if (error) throw error;
  },
};

export type Account = {
  id: string;
  // convidado: o usuário anônimo criado sem ninguém pedir
  anonymous: boolean;
  email: string;
  name: string;
  avatarUrl: string | null;
};

export type AccountChanges = {
  email?: string;
  password?: string;
  data?: { name?: string; avatar_url?: string | null };
};

// O que as regras de conta precisam do SDK. Separado pra testar sem rede.
export interface AuthGateway {
  current(): Promise<Account | null>;
  ensureGuest(): Promise<void>;
  update(changes: AccountChanges): Promise<Account>;
  // renova o token: as regras do banco leem dados dele, como is_anonymous
  refresh(): Promise<void>;
  signUp(name: string, email: string, password: string): Promise<Account>;
  signIn(email: string, password: string): Promise<Account>;
  signOut(): Promise<void>;
  uploadAvatar(userId: string, image: ArrayBuffer): Promise<{ url: string; path: string }>;
  removeAvatars(userId: string, keepPath?: string): Promise<void>;
  deleteAccount(): Promise<void>;
}

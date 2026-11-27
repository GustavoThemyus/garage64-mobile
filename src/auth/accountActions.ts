import { BuildsRepository } from "../storage/buildsRepository";
import { Build } from "../types/build";
import { AccountError } from "./errors";
import { cleanName } from "./names";
import { AuthGateway } from "./types";
import { emailError, nameError, passwordError } from "./validation";

function ensureValid(...errors: (string | null)[]) {
  const first = errors.find((error) => error !== null);
  if (first) throw new AccountError(first);
}

const CONFIRMATION_ON =
  "E-mail confirmation is turned on for this project, so the change could not be completed.";

export function createAccountActions(auth: AuthGateway, builds: BuildsRepository) {
  // Só as builds de convidado acompanham a pessoa: as de uma conta ficam na conta.
  async function guestBuilds(): Promise<Build[]> {
    const account = await auth.current();
    if (!account?.anonymous) return [];
    return builds.list().catch(() => []);
  }

  async function copy(list: Build[]) {
    for (const build of list) await builds.save(build);
  }

  async function signedIn() {
    const account = await auth.current();
    if (!account || account.anonymous) throw new AccountError("Sign in first.");
    return account;
  }

  // Trocar e-mail ou senha exige a senha atual: quem pegar o aparelho destravado não toma a conta.
  async function confirmPassword(currentPassword: string) {
    const account = await signedIn();
    await auth.signIn(account.email, currentPassword);
    return account;
  }

  return {
    // Converter o convidado mantém o id, então as builds continuam sendo dele.
    async createAccount(rawName: string, rawEmail: string, password: string) {
      const name = cleanName(rawName);
      const email = rawEmail.trim().toLowerCase();
      ensureValid(nameError(name), emailError(email), passwordError(password));

      const current = await auth.current();
      if (!current?.anonymous) {
        await auth.signUp(name, email, password);
        return;
      }
      const converted = await auth.update({ email, data: { name } });
      if (converted.email !== email) throw new AccountError(CONFIRMATION_ON);
      await auth.update({ password });
      await auth.refresh();
    },

    async signIn(rawEmail: string, password: string) {
      const email = rawEmail.trim().toLowerCase();
      ensureValid(emailError(email), password ? null : "Enter your password.");

      const carried = await guestBuilds();
      await auth.signIn(email, password);
      await copy(carried).catch(() => {
        throw new AccountError(
          "You are signed in, but the builds made as a guest could not be copied.",
        );
      });
    },

    async signOut() {
      await auth.signOut();
      await auth.ensureGuest();
    },

    async changeName(rawName: string) {
      await signedIn();
      const name = cleanName(rawName);
      ensureValid(nameError(name));
      await auth.update({ data: { name } });
    },

    async changeEmail(rawEmail: string, currentPassword: string) {
      const email = rawEmail.trim().toLowerCase();
      ensureValid(emailError(email));
      await confirmPassword(currentPassword);
      const updated = await auth.update({ email });
      if (updated.email !== email) throw new AccountError(CONFIRMATION_ON);
    },

    async changePassword(currentPassword: string, password: string) {
      ensureValid(passwordError(password));
      await confirmPassword(currentPassword);
      await auth.update({ password });
    },

    async setAvatar(image: ArrayBuffer) {
      const account = await signedIn();
      const { url, path } = await auth.uploadAvatar(account.id, image);
      await auth.update({ data: { avatar_url: url } });
      // sobra de arquivo antigo não impede a troca
      await auth.removeAvatars(account.id, path).catch(() => {});
    },

    async removeAvatar() {
      const account = await signedIn();
      await auth.update({ data: { avatar_url: null } });
      await auth.removeAvatars(account.id);
    },

    async deleteAccount() {
      const account = await signedIn();
      await auth.removeAvatars(account.id);
      await auth.deleteAccount();
      await auth.signOut().catch(() => {});
      await auth.ensureGuest();
    },
  };
}

export type AccountActions = ReturnType<typeof createAccountActions>;

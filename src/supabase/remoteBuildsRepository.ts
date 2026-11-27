import { BuildsRepository } from "../storage/buildsRepository";
import { BuildRow, buildToRow, newestFirst, rowToBuild } from "./buildRows";

// As três operações de banco que o repositório usa. Separadas do SDK pra testar sem rede.
export interface BuildsTable {
  select(): Promise<unknown[]>;
  upsert(row: BuildRow): Promise<void>;
  remove(id: string): Promise<void>;
}

export interface MigrationFlag {
  isDone(): Promise<boolean>;
  markDone(): Promise<void>;
}

type RemoteOptions = {
  table: BuildsTable;
  getUserId: () => Promise<string>;
  // Builds que já estavam no aparelho antes do banco. São movidas pro banco uma única vez.
  legacy?: BuildsRepository;
  flag?: MigrationFlag;
};

export function createRemoteBuildsRepository({
  table,
  getUserId,
  legacy,
  flag,
}: RemoteOptions): BuildsRepository {
  return {
    async list() {
      const userId = await getUserId();
      const remote = (await table.select())
        .map(rowToBuild)
        .filter((build) => build !== null);

      if (!legacy || !flag) return newestFirst(remote);
      const local = await legacy.list();
      if (local.length === 0) return newestFirst(remote);

      // com a marca feita, essas builds já subiram antes e só falta tirar a cópia do aparelho
      const known = new Set(remote.map((build) => build.id));
      const pending = (await flag.isDone())
        ? []
        : local.filter((build) => !known.has(build.id));
      for (const build of pending) {
        await table.upsert(buildToRow(build, userId));
      }
      await flag.markDone();
      // sem apagar, o próximo usuário deste aparelho receberia as mesmas builds
      for (const build of local) await legacy.remove(build.id);
      return newestFirst([...remote, ...pending]);
    },
    async save(build) {
      await table.upsert(buildToRow(build, await getUserId()));
    },
    async remove(id) {
      await getUserId();
      await table.remove(id);
    },
  };
}

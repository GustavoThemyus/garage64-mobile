// Dados de Settings. Pra adicionar um link, inclua um item em LINKS e o rótulo em src/i18n.
export const CREATOR = {
  name: "Gustavo Themyus",
};

export type ExternalLink = {
  id: "github-profile" | "linkedin" | "github-repo";
  url: string;
};

export const LINKS: ExternalLink[] = [
  { id: "github-profile", url: "https://github.com/GustavoThemyus" },
  { id: "linkedin", url: "https://www.linkedin.com/in/gustavothemyus/" },
  { id: "github-repo", url: "https://github.com/GustavoThemyus/garage64-mobile" },
];

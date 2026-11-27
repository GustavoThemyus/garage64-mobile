export function cleanName(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

// Primeira letra do primeiro e do último nome. Array.from não parte um caractere de dois códigos ao meio.
export function initials(name: string): string {
  const words = cleanName(name).split(" ").filter(Boolean);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked.map((word) => Array.from(word)[0].toUpperCase()).join("");
}

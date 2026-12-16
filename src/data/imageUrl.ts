// As fotos do catálogo têm 2500 px e ocupam uns 16 MB cada depois de abertas. O site delas publica versões
// menores, com sufixos que mudam de foto pra foto: [card, destaque]. Sem entrada aqui, vai a original.
const SUFFIXES: Record<string, [small: string, large: string]> = {
  "s1804301-nissan-r34-gtr-bayside-blue-1999-01": ["600x400", "1024x683"],
  "toyota-supra-mk-4-01": ["600x400", "1024x683"],
  "1-18-shelby-gt500-black-gold-stripes-black-1967-01": ["600x400", "1024x683"],
  "1-18-honda-civic-eg6-white-1991-01": ["600x400", "1024x683"],
  "1-18-mazda-rx7-fd3rs-solido-works-neon-green-1999-01": ["600x337", "1024x575"],
  "1-43-bmw-e36-coupe-m3-blue-1999-01": ["600x400", "1024x683"],
  "1-18-subaru-impreza-22b-black-1998-01": ["600x400", "1024x683"],
  "mercedes-benz-560-sec-amg-wide-body-signal-red-1990-01": ["600x400", "1024x683"],
  "s1812203-nissan-silvia-s15-spec-r-aero-solido-works-1999-01": ["600x399", "1024x682"],
  "s1807103-aston-martin-db5-metallic-red-1964-01": ["600x400", "1024x683"],
  "1-18-opel-omega-3000-24v-red-1990-01": ["600x400", "1024x683"],
  "s1804104-mclaren-f1-gt-r-orange-papaya-1996-01": ["600x400", "1024x683"],
  "1-18-alpine-a110-1600s-red-1969-01": ["600x400", "1024x683"],
};

export function imageUrl(url: string, size: "small" | "large"): string {
  const match = url.match(/([^/]+)\.(jpe?g)$/);
  const suffixes = match ? SUFFIXES[match[1]] : undefined;
  if (!suffixes) return url;
  return url.replace(/\.(jpe?g)$/, `-${suffixes[size === "small" ? 0 : 1]}.$1`);
}

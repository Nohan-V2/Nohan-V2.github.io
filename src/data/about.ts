// Textes de la section « À propos » et centres d'intérêt.
export const aboutParagraphs = [
  "Tout a commencé en 2022, pendant un stage d'observation à la SNCF : j'y ai réalisé mes premières pages en HTML et CSS, et je n'ai plus arrêté. Depuis, j'apprends en construisant — un tirage au sort pour Valorant, un Puissance 4, une app de dessin chronométrée, une extension VS Code — parce que ce qui me plaît, c'est créer des outils que les gens ont vraiment envie d'utiliser.",
  "En formation Développeur Web & Web Mobile à EDEN School, je cherche une alternance ou un stage partout en Île-de-France — startup, agence, ESN ou grand groupe. Disponible immédiatement. Je parle français, anglais (B2), et j'ai des notions d'espagnol et de japonais.",
] as const;

export type InterestVariant = "dark" | "outline" | "accent";

export const interests: { kanji: string; label: string; variant: InterestVariant }[] = [
  { kanji: "遊", label: "Jeux vidéo", variant: "dark" },
  { kanji: "描", label: "Dessin", variant: "outline" },
  { kanji: "音", label: "Musique", variant: "outline" },
  { kanji: "技", label: "High-tech", variant: "outline" },
  {
    kanji: "日本",
    label: "Culture japonaise — j'apprends la langue, d'où les kanji de ce site.",
    variant: "accent",
  },
];

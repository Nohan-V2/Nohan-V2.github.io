import type { ImageMetadata } from "astro";
import valorouletteImg from "../assets/projects/valoroulette.png";
import cs2ApiImg from "../assets/projects/cs2-api.png";
import puissance4Img from "../assets/projects/puissance4.png";
import speedDrawImg from "../assets/projects/speed-draw.png";
import arcMailImg from "../assets/projects/arc-mail.png";
import roundTo8pxImg from "../assets/projects/round-to-8px.png";

// Captures : déposez le fichier dans `src/assets/projects/`, importez-le ci-dessus,
// puis renseignez `image` et `alt` sur le projet. Astro génère WebP/AVIF et les tailles.

export interface Project {
  title: string;
  description: string;
  tags: string[];
  live: string;
  code: string;
  /** Capture du projet. */
  image: ImageMetadata;
  /** Texte alternatif de la capture. */
  alt: string;
}

export interface FeaturedProject extends Project {
  category: string;
  challenge: string;
}

export interface CardProject extends Project {
  number: string;
  /** Kanji décoratif affiché en haut à droite de la carte. */
  kanji: string;
  /** Libellé du premier lien (par défaut « Démo »). */
  liveLabel?: string;
}

export const featuredProject: FeaturedProject = {
  title: "Valoroulette",
  category: "Jeu vidéo · Web",
  description:
    "Un tirage au sort d'agents Valorant, filtrable par rôle, avec verrouillage des choix, pour ajouter du challenge et de la variété à chaque partie. Mon projet le plus abouti, en production sur GitHub Pages.",
  challenge:
    "Le référencement naturel : rendre visible sur Google un petit site face aux gros sites Valorant. Un chantier que je continue d'améliorer.",
  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
  live: "https://nohan-v2.github.io/Valoroulette/",
  code: "https://github.com/Nohan-V2/Valoroulette",
  image: valorouletteImg,
  alt: "Interface de Valoroulette : grille d'agents Valorant, filtres par rôle et bouton Roll",
};

export const projects: CardProject[] = [
  {
    number: "02",
    kanji: "統計",
    title: "CS2-API",
    description:
      "Récupérer, explorer et exploiter des données Counter-Strike 2 au format JSON via une API REST, puis les mettre en ligne sur Render.",
    tags: ["JavaScript", "API REST", "JSON", "Render"],
    live: "https://cs2-api.onrender.com/",
    code: "https://github.com/Nohan-V2/CS2-API",
    image: cs2ApiImg,
    alt: "Capture de CS2-API",
  },
  {
    number: "03",
    kanji: "四目",
    title: "Connect for Game",
    description:
      "Un Puissance 4 jouable dans le navigateur, à deux ou contre un adversaire géré par l'ordinateur.",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    live: "https://nohan-v2.github.io/TP-connect-for-game/",
    code: "https://github.com/Nohan-V2/TP-connect-for-game",
    image: puissance4Img,
    alt: "Capture du Puissance 4 Connect for Game",
  },
  {
    number: "04",
    kanji: "絵",
    title: "Speed Draw",
    description:
      "Une app de dessin contre la montre : un thème imposé, un chrono qui tourne, des calques pour s'organiser.",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://nohan-v2.github.io/Speed-Draw",
    code: "https://github.com/Nohan-V2/Speed-Draw",
    image: speedDrawImg,
    alt: "Capture de Speed Draw : toile de dessin, thème et chrono",
  },
  {
    number: "05",
    kanji: "便",
    title: "ARC Mail",
    description:
      "Une interface de messagerie avec liste de contacts et conversations, réalisée en équipe avec Alexis, Tibo et Hadrien.",
    tags: ["HTML", "CSS", "JavaScript", "Travail d'équipe"],
    live: "https://nohan-v2.github.io/ARC-Mail",
    code: "https://github.com/Nohan-V2/ARC-Mail",
    image: arcMailImg,
    alt: "Capture d'ARC Mail : liste de conversations et écran de connexion",
  },
  {
    number: "06",
    kanji: "八",
    title: "Round to 8px",
    description:
      "Une extension VS Code qui arrondit automatiquement les valeurs en px au multiple de 8 (ou 4) dans les fichiers CSS et SCSS, à la sauvegarde.",
    tags: ["TypeScript", "Extension VS Code"],
    live: "https://github.com/Nohan-V2/nohan.round-to-8px-0.0.1/releases/tag/vsix",
    liveLabel: "Télécharger",
    code: "https://github.com/Nohan-V2/nohan.round-to-8px-0.0.1",
    image: roundTo8pxImg,
    alt: "Grille 8 points illustrant l'extension Round to 8px",
  },
];

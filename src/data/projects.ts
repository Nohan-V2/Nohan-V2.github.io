import type { ImageMetadata } from "astro";

// Pour ajouter une capture : déposez le fichier dans `src/assets/projects/`,
// importez-le ici puis renseignez `image` et `imageAlt` sur le projet.
// Exemple :
//   import valorouletteShot from "../assets/projects/valoroulette.png";
//   image: valorouletteShot,

export interface Project {
  title: string;
  description: string;
  tags: string[];
  live: string;
  code: string;
  /** Capture du projet (optionnelle). */
  image?: ImageMetadata;
  imageAlt?: string;
}

export interface FeaturedProject extends Project {
  category: string;
  domain: string;
  challenge: string;
}

export interface CardProject extends Project {
  number: string;
  /** Kanji décoratif affiché en haut à droite de la carte. */
  kanji: string;
}

export const featuredProject: FeaturedProject = {
  title: "Valoroulette",
  category: "Jeu vidéo · Web",
  domain: "valoroulette-six.vercel.app",
  description:
    "Un tirage au sort d'agents Valorant, filtrable par rôle, avec verrouillage des choix, pour ajouter du challenge et de la variété à chaque partie. Mon projet le plus abouti, en production sur Vercel.",
  challenge:
    "Le référencement naturel : rendre visible sur Google un petit site face aux gros sites Valorant. Un chantier que je continue d'améliorer.",
  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO"],
  live: "https://valoroulette-six.vercel.app/",
  code: "https://github.com/Nohan-V2/Valoroulette",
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
  },
];

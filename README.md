# Portfolio — Nolann Seck

Portfolio de Nolann Seck, développeur web & web mobile en formation à EDEN School,
en recherche d'alternance / de stage en Île-de-France.

**En ligne :** https://nohan-v2.github.io

- [Astro](https://astro.build) + TypeScript, CSS natif, aucun framework UI.
- Zéro JavaScript côté client hormis deux petits scripts inline (bouton « Copier l'adresse »,
  apparitions au scroll).
- SEO : meta, Open Graph / Twitter Card, JSON-LD `Person`, sitemap, `robots.txt`.
- Polices auto-hébergées (`@fontsource`) ; Noto Sans JP réduite aux seuls kanji utilisés.
- Déploiement automatique sur GitHub Pages à chaque push sur `main`.

## Commandes

Prérequis : Node.js 22.12 ou plus récent.

| Commande          | Rôle                                                                 |
| ----------------- | -------------------------------------------------------------------- |
| `npm install`     | Installe les dépendances                                             |
| `npm run dev`     | Serveur de développement sur http://localhost:4321                   |
| `npm run build`   | Vérifie les types (`astro check`) puis génère le site dans `dist/`   |
| `npm run preview` | Sert le build de production en local                                 |
| `npm run font:jp` | Régénère la police japonaise après l'ajout d'un nouveau kanji        |
| `npm run images`  | Régénère l'image Open Graph et les favicons PNG (nécessite Chrome)   |

## Où modifier quoi

| Je veux changer…                                     | Fichier                                    |
| ---------------------------------------------------- | ------------------------------------------ |
| Nom, description SEO, email, liens GitHub / LinkedIn | `src/data/site.ts`                         |
| Menu, chiffres sous le hero, mots du bandeau         | `src/data/site.ts`                         |
| Projets (textes, tags, liens, captures)              | `src/data/projects.ts`                     |
| Compétences de la section « Mes outils »             | `src/data/stack.ts`                        |
| Textes « À propos » et centres d'intérêt             | `src/data/about.ts`                        |
| Titre et texte d'accroche du hero                    | `src/components/Hero.astro`                |
| Couleurs, polices, espacements globaux               | `src/styles/global.css` (variables `:root`) |
| CV                                                   | remplacer `public/cv-nolann-seck.pdf`      |

### Ajouter une capture de projet

1. Déposez l'image (PNG ou JPG, idéalement 1600 px de large) dans `src/assets/projects/`.
2. Dans `src/data/projects.ts`, importez-la et renseignez `image` et `imageAlt` sur le projet :

   ```ts
   import valorouletteShot from "../assets/projects/valoroulette.png";
   // …
   image: valorouletteShot,
   imageAlt: "Page d'accueil de Valoroulette avec la roue de tirage",
   ```

Astro la convertit automatiquement en WebP et en plusieurs tailles. Pour Valoroulette, la capture
remplace le visuel « roue ».

### Ajouter un kanji

Les kanji décoratifs utilisent une version réduite de Noto Sans JP. Après avoir ajouté un nouveau
caractère japonais dans `src/`, lancez `npm run font:jp` pour régénérer
`src/assets/fonts/noto-sans-jp-900-subset.woff2`.

## Structure

```
src/
├── assets/          # police japonaise réduite, captures de projets
├── components/      # Nav, Hero, Marquee, FeaturedProject, ProjectCard, Stack, About, Contact, Footer
├── data/            # contenus modifiables (site, projets, stack, à propos)
├── layouts/         # BaseLayout : <head>, SEO, JSON-LD, scripts inline
├── pages/           # index.astro
└── styles/          # global.css : design tokens et styles partagés
public/              # CV, favicons, image Open Graph, robots.txt
scripts/             # génération de la police japonaise et des images
```

## Déploiement

Le workflow `.github/workflows/deploy.yml` (action officielle `withastro/action`) construit et publie
le site à chaque push sur `main`. Dans **Settings → Pages** du dépôt, la source doit être
**GitHub Actions**.

// Informations générales du site : identité, liens, SEO.
export const site = {
  name: "Nolann Seck",
  jobTitle: "Développeur web & web mobile",
  title: "Nolann Seck — Développeur web & web mobile en alternance",
  description:
    "Portfolio de Nolann Seck, développeur web & web mobile en formation à EDEN School. React, Next.js, PHP / Laravel, SQL. En recherche d'alternance et de stage en Île-de-France.",
  locale: "fr_FR",
  email: "nolann.seck@gmail.com",
  city: "La Queue-en-Brie",
  postalCode: "94510",
  region: "Île-de-France",
  school: "EDEN School",
  ogImage: "/og-image.png",
} as const;

export const links = {
  github: "https://github.com/Nohan-V2",
  linkedin: "https://www.linkedin.com/in/nolann-seck-727873398/",
  cv: "/cv-nolann-seck.pdf",
} as const;

export const nav = [
  { href: "#projets", number: "01", label: "Projets" },
  { href: "#stack", number: "02", label: "Stack" },
  { href: "#apropos", number: "03", label: "À propos" },
  { href: "#contact", number: "04", label: "Contact" },
] as const;

// Bandeau sous le hero.
export const facts = [
  { label: "Formation", value: "Dév. Web & Web Mobile — RNCP 5" },
  { label: "Rythme", value: "1 sem. école / 3 sem. entreprise" },
  { label: "Basé à", value: "La Queue-en-Brie (94)" },
  { label: "Jusqu'à", value: "Août 2027" },
] as const;

// Mots du bandeau défilant (marquee).
export const marquee = [
  "HTML",
  "CSS",
  "JavaScript",
  "SEO",
  "Responsive",
  "Accessibilité",
  "ウェブ",
] as const;

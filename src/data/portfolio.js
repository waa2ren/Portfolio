// Toutes les informations du portfolio sont centralisées ici.

export const PROFILE = {
  brand: 'Pierre Calvin',
  shortMark: 'PC',
  role: 'Étudiant en BTS SIO — option SLAM',
  tagline: 'Développement web, systèmes d’exploitation et projets pratiques.',
  location: 'Champs-sur-Marne',
  availability: 'BTS SIO · Option SLAM',
  email: 'calvin.pierre93130@gmail.com',
  aboutImage: './images/project-lumiere.jpg',
  aboutImageAlt: 'Composition abstraite en verre dépoli représentant la rigueur technique',
  bioShort:
    'Étudiant en BTS SIO option SLAM au lycée René Descartes à Champs-sur-Marne, je développe mes bases en création de pages web avec HTML et CSS ainsi qu’en administration et utilisation de Windows et Ubuntu.',
  bioPrinciples: [
    {
      title: 'Clarté',
      text: 'Des bases solides et une présentation simple et lisible.',
    },
    {
      title: 'Pratique',
      text: 'Apprendre en réalisant des projets concrets comme un serveur NAS.',
    },
    {
      title: 'Rigueur',
      text: 'Avancer étape par étape sur le web et les systèmes.',
    },
  ],
  socials: [],
};

// Ordre des pages plein écran (1 page = 100dvh)
export const PAGES = [
  { id: 'accueil', number: '01', label: 'Accueil', theme: 'light' },
  { id: 'a-propos', number: '02', label: 'À propos', theme: 'dark' },
  { id: 'competences', number: '03', label: 'Compétences', theme: 'light' },
  { id: 'projets', number: '04', label: 'Projets', theme: 'light' },
  { id: 'experiences', number: '05', label: 'Expériences', theme: 'dark' },
  { id: 'contact', number: '06', label: 'Contact', theme: 'light' },
];

// Uniquement les 4 compétences demandées par Pierre Calvin
export const SKILLS = [
  {
    id: 'html',
    title: 'HTML',
    category: 'Web',
    description: 'Structuration claire et sémantique des pages web.',
    accent: 'amber',
  },
  {
    id: 'css',
    title: 'CSS',
    category: 'Web',
    description: 'Mise en forme, styles et adaptation responsive aux écrans.',
    accent: 'blue',
  },
  {
    id: 'windows',
    title: 'Windows',
    category: 'Système',
    description: 'Utilisation, configuration et environnement de travail quotidien.',
    accent: 'indigo',
  },
  {
    id: 'ubuntu',
    title: 'Ubuntu',
    category: 'Système',
    description: 'Prise en main et gestion d’un environnement Linux.',
    accent: 'emerald',
  },
];

export const PROJECTS = [
  {
    id: 'serveur-nas-asus',
    title: 'Serveur NAS sur PC portable Asus',
    subtitle: 'Stockage réseau personnel',
    category: 'Projet personnel',
    year: '2026',
    client: 'Projet personnel',
    role: 'Conception & mise en place',
    duration: 'PC portable Asus',
    theme: 'light',
    image: './images/hero-showcase.jpg',
    imageAlt: 'Ordinateur portable illustrant la création du serveur NAS sur PC portable Asus',
    summary:
      'Transformation d’un PC portable Asus en serveur NAS afin de centraliser, organiser et partager des fichiers sur le réseau local.',
    challenge:
      'Réutiliser un ordinateur portable Asus existant pour disposer d’un espace de stockage centralisé et accessible sans investir dans un boîtier NAS dédié.',
    solution:
      'Installation et configuration de l’environnement système sur le PC portable Asus afin de partager les fichiers et dossiers sur le réseau domestique.',
    outcome:
      'Un serveur NAS fonctionnel permettant de stocker, consulter et centraliser ses données directement depuis les autres appareils du réseau.',
    stack: ['PC portable Asus', 'Ubuntu', 'Windows'],
    deliverables: [
      'Préparation du PC portable Asus',
      'Installation et configuration du système',
      'Partage de fichiers sur le réseau local',
      'Tests d’accès depuis d’autres appareils',
    ],
    metrics: [
      { value: 'Asus', label: 'Matériel utilisé' },
      { value: 'NAS', label: 'Stockage réseau' },
      { value: 'Local', label: 'Accès partagé' },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: '2026 — 2026',
    role: 'BTS SIO — option SLAM',
    company: 'Lycée René Descartes · Champs-sur-Marne',
    description:
      'Formation Services Informatiques aux Organisations, spécialité Solutions Logicielles et Applications Métiers.',
  },
  {
    period: '2023 — 2026',
    role: 'Baccalauréat Professionnel',
    company: 'Lycée Théodore Monod · Noisy-le-Sec',
    description:
      'Parcours en lycée professionnel au lycée Théodore Monod à Noisy-le-Sec.',
  },
];

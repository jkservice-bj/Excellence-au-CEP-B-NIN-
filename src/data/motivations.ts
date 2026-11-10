export interface MotivationQuote {
  quote: string;
  author: string;
  context: string;
}

export const MOTIVATIONS: MotivationQuote[] = [
  {
    quote: "Si tous les enfants du pays venaient par leurs mains boucher les trous de la jarre percée, le pays serait sauvé.",
    author: "Roi Guézo du Danxomè",
    context: "L'union, la solidarité et l'effort collectif mènent à la grandeur.",
  },
  {
    quote: "L'effort d'aujourd'hui est la gloire de demain. Le CEP se prépare jour après jour dans la discipline.",
    author: "Sagesse pédagogique béninoise",
    context: "Pour tous les candidats au Certificat d'Études Primaires.",
  },
  {
    quote: "À cœur vaillant, rien d'impossible. Chaque révision te rapproche du premier rang de ton département !",
    author: "Proverbe de nos aînés",
    context: "Encouragement à la persévérance.",
  },
  {
    quote: "Le travail bien fait est un trésor qui ne se déprécie jamais.",
    author: "Maxime républicaine",
    context: "Fraternité - Justice - Travail.",
  },
  {
    quote: "Même le plus grand fromager de la savane est né d'une minuscule graine qui a persévéré dans la terre.",
    author: "Sagesse du Borgou et de l'Atacora",
    context: "Chaque question apprise te fait grandir.",
  },
  {
    quote: "Enfants du Bénin, debout ! La patrie compte sur ta réussite pour bâtir l'avenir.",
    author: "Hymne L'Aube Nouvelle",
    context: "L'amour de la patrie et de l'excellence.",
  },
];

export const STAGE_CONFIG = {
  debutant: {
    label: 'Étape des Débutants',
    subtitle: 'Niveau 1 · Fondations du programme',
    color: 'emerald',
    badge: 'Initié au CEP',
    minPassScore: 12, // 12/20 = 60%
    description: 'Assimile les bases incontournables des dates, définitions et repères essentiels du CM2.',
  },
  moyen: {
    label: 'Étape des Moyens',
    subtitle: 'Niveau 2 · Compréhension approfondie',
    color: 'blue',
    badge: 'Compétent au CEP',
    minPassScore: 12,
    description: 'Maîtrise les mécanismes, relations de cause à effet et processus en ES et EST.',
  },
  excellent: {
    label: 'Étape des Excellents',
    subtitle: 'Niveau 3 · Analyse & Précision',
    color: 'amber',
    badge: 'Major d\'Élite',
    minPassScore: 12,
    description: 'Démontre une précision remarquable sur les questions exigeantes et les situations d\'apprentissage.',
  },
  tres_excellent: {
    label: 'Étape des Très Excellents',
    subtitle: 'Niveau 4 · Distinction Suprême',
    color: 'purple',
    badge: 'Lauréat National',
    minPassScore: 12,
    description: 'Le sommet du CEP ! Résous les questions pièges et décroche la mention Très Bien.',
  },
};

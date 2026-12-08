// Page copy: /a-propos, French. English twin: content/en/about.ts (same keys).
// Bio drafted by Claude from confirmed facts only (facts.md, business.md): Anthony to approve.
// Markers: {years} from business.yearsExperience.
export const aboutPage = {
  title: 'À propos d’Anthony Martins | ATechSolutions',
  description:
    'Anthony Martins, propriétaire-exploitant à Sainte-Marthe-sur-le-Lac : TI gérées pour les bureaux professionnels de la Rive-Nord, sur place.',
  h1: 'À propos d’Anthony Martins',
  lead: 'Je suis le propriétaire-exploitant d’ATechSolutions. Quand vous appelez, c’est moi qui réponds, et quand il faut se déplacer, c’est moi qui me déplace.',
  bio: {
    title: 'Qui je suis',
    paragraphs: [
      'Je m’appelle Anthony Martins. J’habite et je travaille à Sainte-Marthe-sur-le-Lac, et je m’occupe des TI de bureaux professionnels de 5 à 50 employés sur la Rive-Nord et à Laval.',
      'J’ai {years} ans d’expérience en TI. Mon but est simple : que votre bureau ait un service TI, sans l’embauche.',
    ],
  },
  credentials: {
    title: 'Expérience',
    years: 'Années d’expérience',
    pending: 'à confirmer',
  },
  how: {
    title: 'Ma façon de travailler',
    intro: 'Trois choses ne changent pas, peu importe le forfait.',
    items: [
      {
        title: 'Propriétaire-exploitant',
        text: 'Vous parlez à Anthony, pas à un centre d’appels. La personne qui connaît votre bureau est celle qui vous répond.',
      },
      {
        title: 'Un rapport mensuel en langage clair',
        text: 'Chaque mois, vous savez ce qui a été fait et ce qui reste à faire, sans jargon.',
      },
      {
        title: 'Sur place quand ça compte',
        text: 'Je me déplace à votre bureau pour le bilan informatique et chaque fois qu’une visite fait vraiment la différence.',
      },
    ],
  },
  area: {
    title: 'Territoire desservi',
    intro: 'Je me déplace sur la Rive-Nord et à Laval :',
    mapAlt: 'Carte de la zone de service : Sainte-Marthe-sur-le-Lac (port d’attache), Deux-Montagnes, Saint-Eustache, Saint-Joseph-du-Lac, Boisbriand, Mirabel et Laval',
    mapCaption: 'Zone desservie sur place : Rive-Nord et Laval.',
  },
  cta: {
    title: 'Commençons par un bilan informatique',
    text: 'Je viens à votre bureau, j’évalue votre situation et je vous dis clairement où vous en êtes.',
  },
} as const;

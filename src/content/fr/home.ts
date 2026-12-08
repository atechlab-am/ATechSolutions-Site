// Page copy: home, French. English twin: content/en/home.ts (same keys).
// Markers like {years} are filled from src/data/ by HomeView.astro.
export const home = {
  title: 'TI gérées pour bureaux professionnels | ATechSolutions',
  description:
    'Services TI gérés pour les bureaux professionnels de 5 à 50 employés de la Rive-Nord, par un technicien local qui se déplace.',
  h1: 'Votre service TI, sans l’embauche.',
  lead: 'Services TI gérés pour les bureaux professionnels de 5 à 50 employés de la Rive-Nord, par un technicien local qui se déplace.',
  hero: {
  },
  proof: {
    label: 'En bref',
    years: '{years} ans d’expérience',
    bilingual: 'Service bilingue, français d’abord',
    onSite: 'Sur place sur la Rive-Nord',
    rating: 'Note Google : {value} sur 5 ({count} avis)',
  },
  pains: {
    title: 'Ce qui vous inquiète probablement déjà',
    items: [
      {
        icon: 'shield-check',
        title: 'Le questionnaire de votre assureur',
        text: 'Votre assureur pose des questions techniques sur les sauvegardes, l’authentification multifacteur et les mises à jour. J’explique les questions techniques du formulaire ; vous répondez et vous signez.',
      },
      {
        icon: 'clock',
        title: 'Des pannes qui coûtent des heures facturables',
        text: 'Quand le réseau, le courriel ou un poste de travail tombe, vos employés attendent et vos clients aussi. Une panne évitée vaut plus qu’une panne réparée vite.',
      },
    ],
  },
  sectors: {
    title: 'Des TI pensées pour votre type de bureau',
    intro: 'Cinq secteurs, chacun avec ses règles, ses échéances et ses risques.',
    linkLabel: 'Voir ce secteur',
  },
  plans: {
    title: 'Trois forfaits, un prix par utilisateur',
    intro: 'Un prix mensuel clair par utilisateur. Pas de mauvaise surprise sur la facture.',
    badge: 'Recommandé',
    from: 'à partir de',
    unit: 'par utilisateur, par mois',
    linkLabel: 'Voir les détails',
    placeholderText: 'Inclusions à venir (guide des forfaits d’Anthony).',
    contractNote:
      'Engagement minimal de {months} mois, puis préavis écrit de {days} jours. Travaux hors forfait : {onSite} l’heure sur place, {remote} l’heure à distance.',
    allPlans: 'Comparer tous les forfaits',
  },
  steps: {
    title: 'Comment ça fonctionne',
    intro: 'Une démarche en trois étapes, sans jargon.',
    items: [
      { name: 'Évaluer', text: 'Je viens à votre bureau, je fais le tour de vos systèmes et je vous remets un court résumé écrit.' },
      { name: 'Stabiliser', text: 'Nous corrigeons d’abord ce qui expose votre bureau, dans l’ordre des risques.' },
      { name: 'Gérer', text: 'Je m’occupe de vos TI au quotidien et vous recevez un rapport mensuel en langage clair.' },
    ],
  },
  covers: {
    title: 'Ce que couvrent les forfaits',
    intro: 'Les trois forfaits partent de la même base. Les sauvegardes, les visites sur place et les revues de sécurité commencent avec Pro.',
    items: [
      { icon: 'activity', title: 'Surveillance et mises à jour', text: 'Vos ordinateurs sont surveillés et les mises à jour sont installées pour vous.' },
      { icon: 'headset', title: 'Soutien aux employés', text: 'Un problème d’ordinateur ou de courriel ? Votre personnel a quelqu’un à appeler.' },
      { icon: 'file-text', title: 'Microsoft 365', text: 'Utilisateurs, boîtes courriel, licences et authentification multifacteur gérés pour vous.' },
      { icon: 'hard-drive', title: 'Sauvegardes (Pro et Complet)', text: 'Microsoft 365 et ordinateurs sauvegardés, avec une copie hors site au Canada.' },
      { icon: 'map-pin', title: 'Visites sur place (Pro et Complet)', text: 'Je me déplace à votre bureau pour les problèmes couverts par le forfait.' },
      { icon: 'chart-column', title: 'Revues régulières', text: 'Des rencontres sur l’état du réseau, ce qu’il faut remplacer et votre budget TI.' },
    ],
  },
  about: {
    title: 'Qui je suis',
    text: 'Je m’appelle Anthony Martins et je suis le propriétaire-exploitant d’ATechSolutions, à Sainte-Marthe-sur-le-Lac. J’ai {years} ans d’expérience en TI et je travaille seul : quand vous appelez, c’est moi qui réponds. Et quand il faut se déplacer, c’est moi qui me déplace.',
    linkLabel: 'En savoir plus à mon sujet',
  },
  testimonials: {
    title: 'Ce que disent mes clients',
  },
  cta: {
    title: 'Commencez par un bilan informatique gratuit',
    text: 'Je viens à votre bureau, je regarde vos TI et je vous remets un court résumé écrit avec mes recommandations.',
    price: 'Prix :',
    duration: 'Durée :',
    free: 'Gratuit',
    book: 'Réserver mon bilan informatique',
    checklist: {
      title: 'Liste de vérification de l’assurance cyber',
      text: 'Une liste simple pour voir où en est votre bureau avant de me parler.',
    },
  },
} as const;

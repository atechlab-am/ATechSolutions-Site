// Page copy: /forfaits, French. English twin: content/en/plans.ts (same keys).
// Markers like {months} and {pro} are filled from src/data/plans.ts by PlansView.astro. No numbers are typed here.
export const plansPage = {
  title: 'Forfaits et prix | ATechSolutions',
  description:
    'Trois forfaits de TI gérées à prix clair par utilisateur : Essentiel, Pro et Complet. Minimum de {months} mois, puis préavis écrit de {days} jours.',
  h1: 'Forfaits et prix',
  lead: 'Un prix mensuel clair par utilisateur, affiché « à partir de ». Pas de mauvaise surprise sur la facture.',
  cardsTitle: 'Les trois forfaits',
  badge: 'Recommandé',
  from: 'à partir de',
  unit: 'par utilisateur, par mois',
  placeholderText: 'Inclusions à venir (guide des forfaits d’Anthony).',
  compare: {
    title: 'Comparer les forfaits',
    caption: 'Comparaison des forfaits Essentiel, Pro et Complet',
    feature: 'Ce qui est inclus',
    priceRow: 'Prix par utilisateur, par mois',
    inclusionsRow: 'Inclusions',
    included: 'Inclus',
    notIncluded: 'Non inclus',
  },
  fits: {
    title: 'À qui s’adresse chaque forfait',
    intro: 'Un point de départ pour choisir. Le bilan informatique gratuit confirme le bon forfait pour votre bureau.',
    label: 'Convient à :',
  },
  addOn: {
    title: 'En option : surveillance des menaces 24 h sur 24 via un partenaire',
    text: 'Pour les clients qui veulent une surveillance des menaces 24 h sur 24, ATechSolutions revend un service de surveillance d’un fournisseur de sécurité reconnu (par exemple Huntress ou un fournisseur semblable). C’est le fournisseur qui surveille ; j’en fais la configuration et je reste votre personne-ressource.',
    priceLabel: 'Prix :',
    unit: 'par utilisateur, par mois',
    quoted: 'Sur soumission',
  },
  notIncluded: {
    title: 'Ce qui n’est pas inclus',
    intro: 'Pour que ce soit clair dès le départ, voici ce que chaque forfait ne comprend pas.',
    placeholderText: 'Exclusions à venir (guide des forfaits d’Anthony).',
  },
  outside: {
    title: 'Travaux hors forfait',
    intro: 'Ce qui n’est pas couvert par votre forfait est facturé à l’heure.',
    onSite: 'Sur place (sans forfait)',
    remote: 'À distance (sans forfait)',
    planOnSite: 'Sur place pour un client avec forfait, y compris les heures au-delà du forfait',
    projects: 'Projets, et explication des questions techniques du questionnaire de l’assureur',
    perHour: 'l’heure',
  },
  contract: {
    title: 'Engagement et préavis',
    text: 'L’engagement minimal est de {months} mois. Ensuite, un préavis écrit de {days} jours suffit pour y mettre fin.',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        q: 'Comment le prix est-il calculé ?',
        a: 'Le prix est calculé par utilisateur, par mois, et affiché « à partir de ». Le forfait Essentiel commence à {essentiel}, le forfait Pro à {pro} et le forfait Complet à {complet}. Sans forfait, le travail est facturé {onSite} l’heure sur place et {remote} l’heure à distance.',
      },
      {
        q: 'Y a-t-il un contrat à long terme ?',
        a: 'L’engagement minimal est de {months} mois. Ensuite, un préavis écrit de {days} jours suffit pour y mettre fin.',
      },
      {
        q: 'Vous déplacez-vous à mon bureau ?',
        a: 'Oui. Je suis à Sainte-Marthe-sur-le-Lac et je me déplace sur la Rive-Nord et à Laval. Le bilan informatique gratuit se fait sur place. Les travaux sur place hors forfait sont facturés {onSite} l’heure.',
      },
      {
        q: 'Que se passe-t-il le premier mois ?',
        a: 'Je commence par évaluer vos systèmes à votre bureau, puis je corrige d’abord ce qui expose le plus votre bureau. Une fois vos systèmes stables, je prends en charge le quotidien et vous recevez un rapport mensuel en langage clair.',
      },
    ],
  },
  cta: {
    title: 'Pas certain du forfait qui vous convient ?',
    text: 'Commencez par le bilan informatique gratuit. Je viens à votre bureau, je regarde votre situation et je vous recommande le forfait qui correspond à vos besoins.',
  },
} as const;

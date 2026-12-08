// Page copy: /bilan-ti, French. English twin: content/en/assessment.ts (same keys).
// Markers like {days} are filled from src/data/plans.ts by AssessmentView.astro. The paid review prices live in `detailedReview` there.
export const assessmentPage = {
  title: 'Bilan informatique gratuit | ATechSolutions',
  description:
    'Un bilan informatique gratuit sur place : 1 à 2 heures à votre bureau, puis un court résumé écrit avec mes recommandations.',
  h1: 'Votre bilan informatique gratuit',
  lead: 'Je viens à votre bureau pendant 1 à 2 heures, je regarde vos TI, puis je vous remets un court résumé écrit avec mes recommandations. Pas de pointage, pas de verdict de conformité.',
  offer: {
    title: 'L’offre',
    text: 'Le bilan informatique est le point de départ : il vous dit clairement ce que j’ai observé et ce que je recommande de corriger en premier.',
    price: 'Prix :',
    free: 'Gratuit',
    duration: 'Durée :',
  },
  checks: {
    title: 'Ce que je regarde',
    intro: 'Je passe en revue l’essentiel de vos TI, puis je note ce que j’ai vu.',
    items: [
      'Authentification multifacteur (MFA) sur le courriel et les accès importants.',
      'Sauvegardes : ce qui est sauvegardé, où, et si une restauration a déjà été essayée.',
      'Protection des postes de travail et mises à jour.',
      'Comptes des utilisateurs et droits d’administrateur.',
      'Réseau, courriel et appareils du bureau.',
      'Vos questions du moment, sur n’importe quel sujet TI.',
    ],
  },
  deliverable: {
    title: 'Ce que vous recevez',
    intro: 'Un court résumé écrit, en langage clair. Il décrit ce que j’ai observé et ce que je recommande. Ce n’est pas un audit de sécurité.',
  },
  paid: {
    title: 'Pour aller plus loin : la revue informatique détaillée',
    text: 'Si vous voulez une revue plus complète de vos TI, je fais une revue informatique détaillée, payante. C’est une revue de votre environnement TI, pas un audit de sécurité. Le prix dépend du nombre d’utilisateurs.',
    usersLabel: 'Nombre d’utilisateurs',
    priceLabel: 'Prix',
    credit: 'Si vous signez un forfait dans les {days} jours qui suivent, le prix de la revue est crédité.',
  },
  form: {
    title: 'Une question avant de réserver ? Écrivez-moi',
    intro: 'Remplissez le formulaire et je vous réponds personnellement. Pour réserver directement, utilisez le bouton « Réserver mon bilan informatique ».',
    id: 'formulaire',
  },
} as const;

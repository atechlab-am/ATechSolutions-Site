// Page copy: /services, French. English twin: content/en/services.ts (same keys).
// Rule (business.md): I am a systems administrator, not a security firm. Describe what I do; never promise results.
export const servicesPage = {
  title: 'Services TI gérés | ATechSolutions',
  description: 'Ce que je fais, ce que fait un partenaire et ce pour quoi je vous dirige ailleurs : services TI gérés pour les bureaux de la Rive-Nord.',
  h1: 'Ce que je fais, et ce que je confie à d’autres',
  lead: 'Je suis administrateur de systèmes. Voici, en toute transparence, ce dont je m’occupe, ce que je fais faire par un partenaire et ce pour quoi je vous dirige vers un spécialiste.',
  columns: [
    {
      title: 'Je m’en occupe',
      intro: 'Le travail d’un administrateur de systèmes, fait par moi.',
      items: [
        'Installation et configuration des ordinateurs, de Microsoft 365 et du réseau.',
        'Entretien et mises à jour (correctifs) des ordinateurs et des applications courantes.',
        'Surveillance des ordinateurs et du réseau, avec alertes examinées pendant les heures ouvrables.',
        'Sauvegardes vérifiées (à partir de Pro) : je contrôle qu’elles s’exécutent et je corrige les échecs.',
        'Soutien à vos employés, à distance et sur place.',
        'Recommandations écrites sur ce qu’il faut corriger ou remplacer.',
      ],
    },
    {
      title: 'Via un partenaire',
      intro: 'En option, avec un fournisseur spécialisé.',
      items: [
        'Surveillance des menaces 24 h sur 24, offerte en option et revendue d’un fournisseur de sécurité établi. C’est le fournisseur qui surveille ; je la configure et je reste votre personne-ressource.',
      ],
      linkLabel: 'Voir l’option sur la page des forfaits',
    },
    {
      title: 'Je vous dirige vers',
      intro: 'Ce qui n’est pas mon métier.',
      items: [
        'Enquête sur une brèche : l’équipe de votre assureur ou une firme de sécurité.',
        'La Loi 25 et les questions juridiques relèvent de votre avocat ou de votre responsable de la protection des renseignements personnels. Je peux leur décrire comment vos systèmes sont configurés.',
      ],
    },
  ],
  insurance: {
    title: 'Le formulaire de votre assureur',
    text: 'J’explique les questions techniques du formulaire de votre assureur ; vous répondez et vous signez.',
  },
  cta: {
    title: 'Pas certain de ce dont vous avez besoin ?',
    text: 'Commencez par le bilan informatique gratuit : je viens à votre bureau, je regarde vos TI et je vous remets un court résumé écrit avec mes recommandations.',
  },
} as const;

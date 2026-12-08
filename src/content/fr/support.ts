// Page copy: /soutien, French. English twin: content/en/support.ts (same keys). Existing clients only: no sales form.
export const supportPage = {
  title: 'Soutien aux clients | ATechSolutions',
  description: 'Page de soutien pour les clients d’ATechSolutions : réservation d’une session de soutien à distance et ligne téléphonique urgente.',
  h1: 'Soutien aux clients',
  lead: 'Cette page est réservée aux clients actuels. Choisissez la façon la plus rapide de me joindre.',
  book: {
    title: 'Réserver une session de soutien',
    text: 'Choisissez une heure qui vous convient : je me connecte à votre poste à distance et nous réglons le problème ensemble.',
    button: 'Réserver une session',
  },
  urgent: {
    title: 'Ligne téléphonique urgente',
    text: 'Panne complète, courriel inaccessible, incident de sécurité : appelez-moi directement.',
    button: 'Appeler le',
  },
  notClient: {
    text: 'Pas encore client ?',
    link: 'Réservez votre bilan informatique.',
  },
} as const;

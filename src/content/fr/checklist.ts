// Page copy: /liste-verification, French. English twin: content/en/checklist.ts (same keys).
export const checklistPage = {
  title: 'Liste de vérification de l’assurance cyber | ATechSolutions',
  description:
    'Liste d’une page à imprimer ou à enregistrer en PDF : les contrôles que les assureurs cyber demandent. Accès par un court formulaire.',
  h1: 'Liste de vérification de l’assurance cyber',
  lead: 'Une page, huit points. Cochez ce qui est en place dans votre bureau, puis imprimez-la ou enregistrez-la en PDF.',
  gate: {
    title: 'Accédez à la liste',
    intro: 'Remplissez ces quatre champs et la liste s’affiche tout de suite sur cette page.',
    id: 'formulaire',
  },
  sheet: {
    title: 'Liste de vérification de l’assurance cyber',
    subtitle: 'Cochez chaque point qui est en place dans votre bureau.',
    insuranceTitle: 'Assurance cyber',
    insurance: [
      'MFA sur le courriel, l’accès à distance et les comptes administrateurs.',
      'Sauvegardes hors ligne ou immuables, avec une restauration testée.',
      'Détection et réponse (EDR) sur tous les postes.',
      'Mises à jour de sécurité appliquées selon un calendrier.',
      'Filtrage du courriel contre l’hameçonnage.',
      'Formation du personnel au moins une fois par année.',
      'Comptes administrateurs distincts des comptes de tous les jours.',
      'Plan de réponse aux incidents écrit, avec les numéros à appeler.',
    ],
    disclaimer: 'Cette liste n’est pas un avis juridique et ne garantit pas l’approbation d’une assurance.',
    contactLead: 'Besoin d’aide pour la remplir ? Appelez-moi au',
    printedBy: 'Préparé par',
  },
  actions: {
    print: 'Imprimer ou enregistrer en PDF',
    printHint: 'Dans la fenêtre d’impression, choisissez « Enregistrer en PDF » comme destination.',
    unlockedTitle: 'Voici votre liste',
  },
} as const;

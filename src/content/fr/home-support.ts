// Page copy: /particuliers, French. English twin: content/en/home-support.ts. Footer-only page.
// Carried over from old-site/residential.html. Left out: the old wider service area wording (banned), opening hours (facts.md Hours is a PLACEHOLDER)
// and the 1-business-day promise (the FAQ states the confirmed response time).
export const homeSupportPage = {
  title: 'Soutien TI pour particuliers | ATechSolutions',
  description: 'Soutien informatique pour particuliers, Rive-Nord et Laval : dépannage, configuration, Wi-Fi et sauvegardes, à distance ou à domicile, sans contrat.',
  h1: 'Soutien TI pour particuliers',
  lead: 'Un problème de technologie à la maison ? Je vous aide à distance ou chez vous, en langage clair, sans mauvaise surprise sur la facture.',
  helps: {
    title: 'Ce pour quoi je peux vous aider',
    items: [
      { title: 'Réparation et dépannage', text: 'Ordinateur qui gèle, plante ou ne démarre plus.' },
      { title: 'Remise en forme d’un ordinateur lent', text: 'Redonner de la vitesse à un appareil qui ralentit.' },
      { title: 'Nouvel ordinateur et transfert de données', text: 'Déplacer vos fichiers, applications et réglages vers le nouvel appareil.' },
      { title: 'Wi-Fi et réseau domestique', text: 'Configuration du routeur et problèmes de couverture.' },
      { title: 'Imprimantes et périphériques', text: 'Imprimantes, numériseurs et disques externes qui fonctionnent bien.' },
      { title: 'Mise à niveau vers Windows 11', text: 'Une mise à niveau sécuritaire, avec vos données préservées.' },
      { title: 'Maison connectée', text: 'Appareils connectés, réseaux maillés et connexion stable.' },
      { title: 'Sauvegarde des données', text: 'Protéger vos photos et vos documents contre la perte.' },
    ],
  },
  pricing: {
    title: 'Des prix simples et honnêtes',
    items: [
      'Soumission sur demande.',
      'À distance ou sur place, le même tarif.',
      'Facturation par tranches de 15 minutes.',
      'Aucun contrat, aucuns frais mensuels.',
      'Les visites sur place comprennent des frais de déplacement fixes selon la distance.',
      'Facture après les travaux.',
    ],
  },
  how: {
    title: 'Comment ça se passe',
    steps: [
      { title: 'Vous appelez ou écrivez', text: 'Décrivez votre problème. Aucune connaissance technique requise.' },
      { title: 'Je me connecte à distance ou je me déplace', text: 'La plupart des problèmes se règlent à distance.' },
      { title: 'Je règle le problème et je vous explique', text: 'En langage clair, sans jargon.' },
      { title: 'Vous payez le temps passé', text: 'Rien de plus.' },
    ],
  },
  cta: {
    title: 'Prêt à retrouver une technologie qui fonctionne ?',
    text: 'Appelez-moi ou écrivez-moi et dites-moi ce qui ne va pas. Je vous guiderai vers la solution la plus rapide.',
    area: 'Territoire : Rive-Nord et Laval.',
    email: 'Écrire à',
  },
} as const;

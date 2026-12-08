// Page copy: /fournisseurs, French. English twin: content/en/vendors.ts. Footer-only page.
// Carried over from old-site/field-service.html. Removed on purpose: the old wider service area (banned wording, see business.md)
export const vendorsPage = {
  title: 'Service terrain pour fournisseurs | ATechSolutions',
  description:
    'Technicien sur place pour fournisseurs de matériel et gestionnaires de garanties : travaux ciblés, sur appel ou planifiés, Rive-Nord et Laval.',
  h1: 'Service terrain pour fournisseurs',
  lead: 'ATechSolutions prend des travaux terrain ciblés, sur billet, pour des fournisseurs de matériel, des entreprises de disposition d’actifs TI, des gestionnaires de garanties et des plateformes de service terrain.',
  coverage: {
    title: 'Territoire',
    text: 'Basé à Sainte-Marthe-sur-le-Lac, je dessers la Rive-Nord et Laval.',
  },
  track: {
    title: 'Expérience',
    text: '{years} ans d’expérience pratique en TI et en travail terrain : diagnostic de matériel, réseautique et dépannage sur place.',
  },
  capabilities: {
    title: 'Ce que je fais',
    intro: 'Des travaux ciblés, exécutés selon les spécifications.',
    items: [
      { title: 'Matériel de serveur', text: 'Remplacement de pièces, diagnostic au niveau des composants et dépannage sur place de serveurs en rack et en tour.' },
      { title: 'Réseautique', text: 'Installation et remplacement de commutateurs, déploiement de bornes d’accès, câblage et dépannage de la connectivité.' },
      { title: 'Matériel de point de vente', text: 'Installation, remplacement et dépannage de la connectivité de terminaux de point de vente.' },
      { title: 'Ordinateurs de bureau et portables', text: 'Diagnostic matériel, remplacement de composants et travaux d’imagerie pour des parcs d’appareils.' },
    ],
  },
  availability: {
    title: 'Disponibilité',
    text: 'Disponible sur appel et pour des billets planifiés. Les délais de réponse exacts sont confirmés au contrat. Les tarifs sont négociés par contrat.',
  },
  cta: {
    title: 'Vous cherchez un sous-traitant pour du travail sur place ?',
    text: 'Écrivez-moi pour discuter du territoire, de la disponibilité et de la façon dont je m’intègre à votre processus d’affectation.',
    button: 'Écrire à ATechSolutions',
  },
} as const;

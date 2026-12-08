// Page copy: /region/<slug>, French. English twin: content/en/towns.ts (same keys = TownPage ids in src/data/towns.ts).
// Drafted by Claude, to approve. Anthony gave no local detail beyond travel time ("je soutiens ces villes, sans bureau sur place"):
// the opening paragraphs use only public geography, and each page carries an HTML comment TODO: local detail.
// Never invent a local client, street or statistic here. Travel times come from src/data/towns.ts (estimates).
// Each `opening` must be unique across pages (npm run check:context checks it).
export const townShared = {
  sectorsTitle: 'Les cinq types de bureaux que je soutiens ici',
  sectorsIntro: 'Je travaille avec les mêmes cinq types de bureaux professionnels partout sur la Rive-Nord et à Laval. Choisissez le vôtre pour voir comment je m’y prends.',
  sectorLinkLabel: 'Voir la page',
  travelTitle: 'Déplacements et visites sur place',
  response: 'Première réponse en moins de 4 heures. Visite sur place le jour ouvrable suivant.',
  plansTitle: 'Les forfaits',
  plansIntro: 'Les mêmes forfaits partout dans mon territoire, facturés par utilisateur.',
  formTitle: 'Réservez le bilan informatique de votre bureau',
  areaNote: 'Autres villes desservies',
} as const;

export const townPages = {
  'sainte-marthe-sur-le-lac': {
    title: 'TI gérées à Sainte-Marthe-sur-le-Lac | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Sainte-Marthe-sur-le-Lac, par un technicien établi dans la ville.',
    h1: 'Services informatiques gérés à Sainte-Marthe-sur-le-Lac',
    opening: 'ATechSolutions est établi à Sainte-Marthe-sur-le-Lac, sur les rives du lac des Deux Montagnes. Votre bureau et mon point de départ sont dans la même ville : quand un poste lâche, personne n’a besoin d’organiser un grand déplacement.',
    travel: 'Je pars de Sainte-Marthe-sur-le-Lac : pour un bureau de la ville, comptez au plus {max} minutes de route. C’est la ville où je suis le plus vite sur place.',
    form: 'Je viens à votre bureau de Sainte-Marthe-sur-le-Lac. Remplissez le formulaire et je vous réponds personnellement.',
  },
  'saint-eustache': {
    title: 'TI gérées à Saint-Eustache | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Saint-Eustache, par un technicien qui se déplace.',
    h1: 'Services informatiques gérés à Saint-Eustache',
    opening: 'Saint-Eustache est la plus grande ville de la MRC de Deux-Montagnes : un vieux noyau le long de la rivière des Mille Îles, puis des commerces et des bureaux étalés le long de la route 148 et de l’autoroute 640. Les bureaux professionnels y sont répartis sur un grand territoire, et c’est un technicien qui vient à eux.',
    travel: 'Depuis Sainte-Marthe-sur-le-Lac, comptez de {min} à {max} minutes de route jusqu’à Saint-Eustache. Je me rends à votre bureau, sans que vous ayez à apporter vos appareils.',
    form: 'Je viens à votre bureau de Saint-Eustache. Remplissez le formulaire et je vous réponds personnellement.',
  },
  'deux-montagnes': {
    title: 'TI gérées à Deux-Montagnes | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Deux-Montagnes, par le technicien de la ville voisine.',
    h1: 'Services informatiques gérés à Deux-Montagnes',
    opening: 'Deux-Montagnes touche Sainte-Marthe-sur-le-Lac, de l’autre côté de la limite, au bord du même lac. C’est l’une des villes les plus proches de mon point de départ, et un voisin qui connaît le secteur vaut mieux qu’un centre d’appels à l’autre bout de la ligne.',
    travel: 'Deux-Montagnes est à {min} à {max} minutes de route de Sainte-Marthe-sur-le-Lac. Pour un problème qui ne peut pas attendre, c’est l’un des déplacements les plus courts de mon territoire.',
    form: 'Je viens à votre bureau de Deux-Montagnes. Remplissez le formulaire et je vous réponds personnellement.',
  },
  'saint-joseph-du-lac': {
    title: 'TI gérées à Saint-Joseph-du-Lac | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Saint-Joseph-du-Lac, par un technicien qui se déplace.',
    h1: 'Services informatiques gérés à Saint-Joseph-du-Lac',
    opening: 'Saint-Joseph-du-Lac est surtout connue pour ses vergers et ses terres agricoles, entre Sainte-Marthe-sur-le-Lac et Oka. Quand votre bureau n’est pas dans un parc d’affaires, personne n’est à côté pour vous dépanner : c’est là qu’un technicien qui se déplace fait toute la différence.',
    travel: 'De Sainte-Marthe-sur-le-Lac à Saint-Joseph-du-Lac, comptez de {min} à {max} minutes de route. Je viens chez vous plutôt que de vous demander de venir à moi.',
    form: 'Je viens à votre bureau de Saint-Joseph-du-Lac. Remplissez le formulaire et je vous réponds personnellement.',
  },
  mirabel: {
    title: 'TI gérées à Mirabel | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Mirabel, par un technicien qui se déplace.',
    h1: 'Services informatiques gérés à Mirabel',
    opening: 'Mirabel est l’une des plus vastes villes du Québec, née du regroupement de plusieurs villages comme Saint-Augustin, Saint-Janvier ou Sainte-Scholastique. Elle n’a pas un centre-ville, mais plusieurs, et vos bureaux peuvent se trouver à des kilomètres du plus proche fournisseur de services informatiques.',
    travel: 'Selon le secteur de Mirabel, comptez de {min} à {max} minutes de route depuis Sainte-Marthe-sur-le-Lac. Donnez-moi l’adresse de votre bureau et je vous confirme le temps de déplacement réel.',
    form: 'Je viens à votre bureau de Mirabel, peu importe le village. Remplissez le formulaire et je vous réponds personnellement.',
  },
  boisbriand: {
    title: 'TI gérées à Boisbriand | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Boisbriand, par un technicien qui se déplace.',
    h1: 'Services informatiques gérés à Boisbriand',
    opening: 'Boisbriand est desservie par l’autoroute 640 et à quelques minutes de l’autoroute 15, ce qui la place à portée de route de mon point de départ. Un seul technicien, un seul interlocuteur : quand vous appelez, c’est moi qui réponds.',
    travel: 'Comptez de {min} à {max} minutes de route depuis Sainte-Marthe-sur-le-Lac jusqu’à Boisbriand. Je me déplace à votre adresse.',
    form: 'Je viens à votre bureau de Boisbriand. Remplissez le formulaire et je vous réponds personnellement.',
  },
  laval: {
    title: 'TI gérées à Laval | ATechSolutions',
    description: 'Services TI gérés pour les bureaux professionnels de Laval, par un technicien qui se déplace depuis la Rive-Nord.',
    h1: 'Services informatiques gérés à Laval',
    opening: 'Laval est la troisième ville du Québec et la plus éloignée de mon territoire. Je ne prétends pas y être « à côté » : je m’y rends sur rendez-vous, avec la même disponibilité que sur la Rive-Nord.',
    travel: 'Laval est la ville la plus loin de Sainte-Marthe-sur-le-Lac que je dessers : comptez de {min} à {max} minutes de route, selon le quartier et la circulation. Je vous confirme le temps réel au moment de la réservation.',
    form: 'Je viens à votre bureau de Laval. Remplissez le formulaire et je vous réponds personnellement.',
  },
} as const;

// Page copy: /secteurs/<slug>, French. English twin: content/en/sectors.ts (same keys, same sector ids).
// Drafted by Claude from business.md and Anthony's vocabulary list, to approve. Written separately for each
// sector: only the plan cards and the form are shared between pages.
export const sectorShared = {
  answerLabel: 'Ma réponse :',
  storyTitle: 'Une histoire de client',
} as const;

export const sectorPages = {
  accountants: {
    title: 'TI pour comptables, Rive-Nord | ATechSolutions',
    description:
      'TI gérées pour cabinets de comptables de la Rive-Nord et de Laval : saison fiscale, Taxprep, CaseWare, QuickBooks et portails clients sécurisés.',
    h1: 'TI gérées pour les cabinets de comptables de la Rive-Nord',
    lead: 'Entre février et avril, votre cabinet ne peut pas se permettre une panne. Je m’occupe des postes, des sauvegardes et de la sécurité pour que vous restiez concentrés sur les déclarations de vos clients.',
    pains: {
      title: 'Ce que j’entends dans les cabinets de comptables',
      intro: 'Quatre situations reviennent chaque année, et presque toujours au pire moment.',
      items: [
        {
          title: 'Le poste qui plante en pleine saison fiscale',
          text: 'Taxprep ou CaseWare refuse de s’ouvrir un 28 avril, et le dossier du client doit partir ce soir.',
          answer: 'je prépare vos postes avant la saison : mises à jour faites en janvier, pas en avril, et une personne à joindre directement quand ça coince.',
        },
        {
          title: 'Les données QuickBooks et les fichiers clients ne sont sauvegardés nulle part de fiable',
          text: 'Le fichier de comptabilité vit sur un seul ordinateur, ou sur une clé USB dans un tiroir.',
          answer: 'je mets en place des sauvegardes automatiques de vos logiciels de comptabilité et de vos dossiers, puis je teste une vraie restauration.',
        },
        {
          title: 'Les clients envoient leurs papiers par courriel',
          text: 'Relevés, T4, pièces d’identité : tout arrive en pièce jointe ordinaire, dans une boîte partagée.',
          answer: 'je vous aide à installer un portail client sécurisé et à retirer ces documents des boîtes courriel.',
        },
        {
          title: 'Les renseignements financiers de vos clients sont sur trop d’appareils',
          text: 'Portable de l’associé, ordinateur à la maison, téléphone : personne ne sait exactement où se trouvent les dossiers.',
          answer: 'je dresse la liste des appareils qui contiennent des dossiers clients, j’y active le chiffrement et je retire l’accès des appareils non autorisés.',
        },
      ],
    },
    plans: {
      title: 'Les forfaits, pour un cabinet de comptables',
      intro: 'Chaque forfait est facturé par utilisateur. Pour un cabinet, le calcul est simple : le nombre de personnes qui ouvrent des dossiers clients.',
    },
    form: {
      title: 'Réservez le bilan informatique de votre cabinet',
      intro: 'Je viens à votre bureau, avant la prochaine saison. Remplissez le formulaire : je vous réponds personnellement.',
    },
  },

  'notaries-lawyers': {
    title: 'TI pour notaires et avocats, Rive-Nord | ATechSolutions',
    description:
      'TI gérées pour notaires et avocats, Rive-Nord et Laval : secret professionnel, gestion documentaire et signature électronique.',
    h1: 'TI gérées pour les notaires et les avocats de la Rive-Nord',
    lead: 'Dans une étude, une erreur de courriel ou un ancien employé qui garde son accès peut toucher le secret professionnel. Je m’assure que vos outils tiennent leur promesse de confidentialité.',
    pains: {
      title: 'Ce qui préoccupe les études',
      intro: 'Ces problèmes sont rarement spectaculaires. Ils sont discrets, et c’est ce qui les rend risqués.',
      items: [
        {
          title: 'Le secret professionnel repose sur des courriels et des dossiers mal protégés',
          text: 'Un mandat, une confidence, une pièce au dossier : tout transite par une boîte courriel dont personne n’a vérifié la sécurité.',
          answer: 'j’active l’authentification multifacteur, je sépare les accès par dossier et je règle le courriel pour limiter les envois à la mauvaise personne.',
        },
        {
          title: 'La gestion documentaire est un amas de dossiers partagés',
          text: 'Le même document existe en trois versions, dans des répertoires que tout le monde peut ouvrir.',
          answer: 'je structure l’espace de travail avec des droits par dossier et un historique des modifications, pour que chaque personne voie ce qu’elle doit voir.',
        },
        {
          title: 'L’ancien stagiaire ou l’ancienne adjointe a encore accès',
          text: 'Le départ d’une personne se règle avec la paie, rarement avec les comptes informatiques.',
          answer: 'je tiens une liste d’accès à jour et je coupe tout le jour du départ : courriel, dossiers, logiciels, téléphone.',
        },
        {
          title: 'Les échéances ne pardonnent pas',
          text: 'Un délai de prescription ou un dépôt au tribunal ne se déplace pas parce que le serveur est en panne.',
          answer: 'je surveille vos postes, je garde des sauvegardes testées et je règle les pannes rapidement, avec une personne qui connaît votre étude.',
        },
      ],
    },
    plans: {
      title: 'Les forfaits, pour une étude',
      intro: 'Dans une étude, tout le monde touche à des dossiers : associés, clercs, adjointes. Le prix par utilisateur suit simplement la taille de votre équipe.',
    },
    form: {
      title: 'Réservez le bilan informatique de votre étude',
      intro: 'Je viens à votre bureau pour faire le tour des accès, des courriels et des dossiers. Je vous réponds personnellement.',
    },
  },

  'insurance-brokers': {
    title: 'TI pour courtiers d’assurance, Rive-Nord | ATechSolutions',
    description:
      'TI gérées pour cabinets de courtage en assurance de la Rive-Nord et de Laval : dossiers clients, hameçonnage et exigences MFA des assureurs.',
    h1: 'TI gérées pour les courtiers d’assurance de la Rive-Nord',
    lead: 'Vous demandez à vos clients de prouver leurs mesures de sécurité. Votre propre cabinet doit pouvoir le faire aussi, et vos partenaires assureurs commencent à le vérifier.',
    pains: {
      title: 'Ce que vivent les cabinets de courtage',
      intro: 'Votre cabinet est une cible de choix : il détient des dossiers complets et il écrit à des gens qui s’attendent à recevoir ses courriels.',
      items: [
        {
          title: 'Les dossiers clients contiennent tout',
          text: 'Pièces d’identité, antécédents, adresses, renseignements financiers fournis pour une proposition : un seul dossier ouvre bien des portes à un fraudeur.',
          answer: 'je limite l’accès aux dossiers à ceux qui en ont besoin et je chiffre les postes et les portables qui les contiennent.',
        },
        {
          title: 'Le faux courriel qui imite un assureur ou un client',
          text: 'Une facture, une demande de modification de coordonnées bancaires, un lien de « mise à jour » : l’hameçonnage ressemble à votre travail de tous les jours.',
          answer: 'je renforce le filtre antihameçonnage du courriel et j’explique à votre équipe, en vingt minutes, à quoi ressemble un faux.',
        },
        {
          title: 'Les assureurs exigent maintenant l’authentification multifacteur',
          text: 'Les portails d’assureurs demandent de plus en plus un second facteur de connexion. Votre équipe se retrouve avec trois applications d’authentification différentes.',
          answer: 'je configure et je documente l’authentification multifacteur sur tous vos accès, pour que le jour où un assureur la demande, vous répondiez oui.',
        },
      ],
    },
    plans: {
      title: 'Les forfaits, pour un cabinet de courtage',
      intro: 'Avant de choisir un forfait, le bilan informatique gratuit me permet de voir ce qui est en place et de vous recommander quoi corriger en premier.',
    },
    form: {
      title: 'Réservez le bilan informatique de votre cabinet',
      intro: 'Je regarde ce qui est en place dans votre cabinet et je note mes recommandations. Remplissez le formulaire : je vous réponds personnellement.',
    },
  },

  'real-estate': {
    title: 'TI pour agences immobilières, Rive-Nord | ATechSolutions',
    description:
      'TI gérées pour agences immobilières de la Rive-Nord et de Laval : courtiers mobiles, fraude par courriel et virement et appareils personnels.',
    h1: 'TI gérées pour les agences immobilières de la Rive-Nord',
    lead: 'Vos courtiers travaillent dans leur auto, chez les clients et à la maison. Le bureau n’est plus l’endroit où se trouvent vos données : je protège ce qui se déplace.',
    pains: {
      title: 'Ce qui complique le travail d’une agence',
      intro: 'Ici, le risque n’est pas dans un serveur. Il est dans les téléphones, les portables et les courriels qui circulent pendant une transaction.',
      items: [
        {
          title: 'Les courtiers sont tout le temps en mouvement',
          text: 'Visites, signatures, rendez-vous chez le notaire : le dossier suit le courtier, pas l’inverse.',
          answer: 'je configure l’accès aux dossiers de partout, avec une connexion protégée, pour que le courtier travaille sans emporter les originaux sur sa clé USB.',
        },
        {
          title: 'La fraude par courriel et par virement pendant une transaction',
          text: 'Un fraudeur qui s’invite dans une conversation peut remplacer le compte en fiducie par le sien, quelques jours avant la clôture.',
          answer: 'je sécurise le courriel de chaque courtier et je mets en place une règle simple de vérification par téléphone avant tout changement de coordonnées bancaires.',
        },
        {
          title: 'Les courtiers utilisent leur téléphone et leur portable personnels',
          text: 'Les dossiers d’acheteurs et de vendeurs sont sur un appareil que l’agence ne contrôle pas, partagé avec la famille.',
          answer: 'j’installe sur chaque appareil un verrouillage, le chiffrement et la possibilité d’effacer à distance les données de l’agence, sans toucher aux photos personnelles.',
        },
        {
          title: 'Un courtier part et emporte ses contacts',
          text: 'Les coordonnées des clients restent dans son téléphone et sa boîte courriel.',
          answer: 'je sépare les données de l’agence de celles du courtier, pour que son départ ne laisse rien derrière lui par accident.',
        },
      ],
    },
    plans: {
      title: 'Les forfaits, pour une agence',
      intro: 'Les courtiers indépendants changent parfois d’agence : le prix par utilisateur suit simplement les gens qui travaillent avec vous.',
    },
    form: {
      title: 'Réservez le bilan informatique de votre agence',
      intro: 'Je passe en revue les appareils de vos courtiers, le courriel et les accès. Je vous réponds personnellement.',
    },
  },

  'engineering-construction': {
    title: 'TI pour ingénierie et construction | ATechSolutions',
    description:
      'TI gérées pour bureaux d’ingénierie et de construction, Rive-Nord et Laval : fichiers AutoCAD et Revit, Wi-Fi de chantier, sauvegarde des plans.',
    h1: 'TI gérées pour l’ingénierie et la construction de la Rive-Nord',
    lead: 'Vos plans pèsent des gigaoctets et vos équipes sont à moitié sur les chantiers. Je garde le bureau et la roulotte de chantier connectés, et vos plans à l’abri.',
    pains: {
      title: 'Ce qui bloque les bureaux d’ingénierie',
      intro: 'Ici, une panne ne fait pas qu’agacer. Elle immobilise des gens payés à l’heure.',
      items: [
        {
          title: 'Les gros fichiers AutoCAD et Revit sont lents à ouvrir',
          text: 'Un modèle Revit de plusieurs centaines de mégaoctets prend dix minutes à s’ouvrir sur le réseau du bureau.',
          answer: 'je regarde le goulot : réseau, serveur de fichiers ou poste, puis je corrige ce qui ralentit réellement.',
        },
        {
          title: 'Le Wi-Fi de la roulotte de chantier',
          text: 'Le signal tombe à chaque camion, et les tablettes décrochent au moment de télécharger le dernier plan révisé.',
          answer: 'j’installe un accès fiable pour la roulotte, avec une connexion sécurisée vers le bureau, que les gens du chantier peuvent utiliser sans mot de passe compliqué.',
        },
        {
          title: 'Les plans ne sont pas sauvegardés comme il faut',
          text: 'Les dessins d’un projet vivent sur le poste de l’ingénieur, et la sauvegarde date du mois dernier.',
          answer: 'je sauvegarde automatiquement vos plans et vos modèles, avec plusieurs versions conservées, et je teste la restauration d’un vrai projet.',
        },
        {
          title: 'Les postes puissants coûtent cher et vieillissent mal',
          text: 'Une station de travail coûteuse qui n’est pas mise à jour devient un risque, puis un frein.',
          answer: 'je suis l’âge et l’état de vos postes, je planifie leur remplacement avant qu’ils lâchent et je garde les pilotes graphiques à jour.',
        },
      ],
    },
    plans: {
      title: 'Les forfaits, pour un bureau d’ingénierie ou de construction',
      intro: 'Le prix est par utilisateur, qu’il travaille au bureau, à la maison ou dans la roulotte. Les postes puissants et le réseau de chantier se règlent pendant le bilan informatique.',
    },
    form: {
      title: 'Réservez le bilan informatique de votre bureau',
      intro: 'Je passe au bureau, et au chantier si c’est utile. Je vous réponds personnellement.',
    },
  },
} as const;

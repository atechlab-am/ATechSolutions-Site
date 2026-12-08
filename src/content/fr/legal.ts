// Page copy: /confidentialite and /conditions, French. English twin: content/en/legal.ts (same keys).
// Carried over from old-site/privacy.html and old-site/terms.html (May 2026), translated, then extended.
// Markers: {email} {phone} {onSite} {remote} {months} {days} are filled from src/data/ by LegalView.astro.
// Every item flagged TODO below is a decision Anthony has to confirm; see decisions.md.
interface Section {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  after?: string;
}

export const privacyPage = {
  title: 'Politique de confidentialité | ATechSolutions',
  description: 'Comment ATechSolutions recueille, utilise et protège vos renseignements personnels, vos droits et comment déposer une plainte.',
  h1: 'Politique de confidentialité',
  lead: 'Comment je traite vos renseignements personnels. Cette politique s’applique à tous les formulaires, réservations et demandes de service faits par l’entremise du site d’ATechSolutions.',
  updated: 'Dernière mise à jour : 8 décembre 2026',
  disclaimer: 'Ce texte est fourni à titre informatif. Il ne constitue pas un avis juridique. Pour votre situation particulière, consultez un juriste.',
  sections: [
    {
      id: 'who',
      title: 'Qui je suis',
      paragraphs: [
        'ATechSolutions est une entreprise individuelle exploitée par Anthony Martins, à Sainte-Marthe-sur-le-Lac (Québec). Elle offre des services de TI à des bureaux professionnels de la Rive-Nord et de Laval.',
        'Anthony Martins est la personne responsable de la protection des renseignements personnels. Courriel : {email}.',
      ],
    },
    {
      id: 'collect',
      title: 'Renseignements recueillis',
      paragraphs: ['Quand vous utilisez un formulaire du site ou la réservation, je peux recueillir :'],
      items: [
        'votre nom complet et le nom de votre entreprise ;',
        'votre adresse courriel et, si vous le donnez, votre numéro de téléphone ;',
        'le nombre d’utilisateurs de votre bureau et votre secteur d’activité (formulaire de demande de bilan informatique) ;',
        'votre message et la nature de votre demande ;',
        'le moment de rendez-vous que vous choisissez (réservation).',
      ],
      after: 'Je ne recueille aucun numéro de carte de paiement par l’entremise du site.',
    },
    {
      id: 'use',
      title: 'Utilisation des renseignements',
      paragraphs: ['Les renseignements que vous fournissez servent uniquement à :'],
      items: [
        'répondre à votre demande ou à votre question ;',
        'planifier et fournir les services de TI ;',
        'faire le suivi des travaux effectués ;',
        'vous envoyer des communications liées au service (aucun courriel promotionnel sans votre consentement).',
      ],
    },
    {
      id: 'providers',
      title: 'Fournisseurs de services et transferts hors Québec',
      paragraphs: [
        'Pour faire fonctionner le site, j’utilise des fournisseurs dont les serveurs peuvent se trouver à l’extérieur du Québec, y compris à l’extérieur du Canada. Vos renseignements peuvent donc être transférés hors Québec.',
      ],
      items: [
        'Calendly : planification des rendez-vous. Quand vous réservez, vous utilisez la plateforme de Calendly, qui a sa propre politique de confidentialité.',
        'Fournisseur de courriel (Resend) : envoi des courriels générés par les formulaires du site vers ma boîte de réception.',
        'Cloudflare : hébergement du site, traitement des envois de formulaire, vérification de sécurité (Turnstile) et statistiques de visite sans témoin.',
      ],
      after: 'Ces fournisseurs sont liés par leurs propres engagements de confidentialité.',
    },
    {
      id: 'cookies',
      title: 'Témoins et statistiques',
      paragraphs: [
        'Le site utilise Cloudflare Web Analytics, qui mesure la fréquentation sans témoin et sans profil publicitaire. Google Analytics a été retiré du site : aucune donnée de visite n’est envoyée à Google.',
        'Aucun témoin nécessitant votre consentement n’est utilisé par le site. Si vous réservez par Calendly, cette plateforme peut utiliser ses propres témoins.',
      ],
    },
    {
      id: 'retention',
      title: 'Durée de conservation',
      paragraphs: [
        'Je conserve les dossiers de contact et de service le temps nécessaire pour fournir le service demandé, puis jusqu’à 3 ans par la suite, en cas de suivi ou de garantie. Vous pouvez demander leur destruction en tout temps (voir « Vos droits »).',
      ],
    },
    {
      id: 'rights',
      title: 'Vos droits',
      paragraphs: ['En vertu des lois québécoises applicables, vous avez le droit de :'],
      items: [
        'savoir quels renseignements personnels je détiens à votre sujet ;',
        'en obtenir une copie ;',
        'faire corriger les renseignements inexacts ;',
        'demander leur suppression (sous réserve des obligations légales de conservation) ;',
        'retirer votre consentement à leur utilisation ;',
        'la portabilité : obtenir vos renseignements dans un format technologique structuré et couramment utilisé, ou demander qu’ils soient transmis à une autre organisation.',
      ],
      after: 'Pour exercer ces droits, écrivez à {email}. Je réponds dans les délais prévus par la loi.',
    },
    {
      id: 'complaint',
      title: 'Plainte à la Commission d’accès à l’information',
      paragraphs: [
        'Si vous estimez que je ne respecte pas vos droits, écrivez-moi d’abord : je ferai de mon mieux pour régler la situation. Vous avez aussi le droit de déposer une plainte auprès de la Commission d’accès à l’information du Québec (CAI), sur cai.gouv.qc.ca.',
      ],
    },
    {
      id: 'incidents',
      title: 'Incidents de confidentialité',
      paragraphs: [
        'En cas d’incident de confidentialité présentant un risque de préjudice sérieux, j’avise les personnes concernées et la Commission d’accès à l’information, comme la loi l’exige.',
      ],
    },
    {
      id: 'changes',
      title: 'Modifications de cette politique',
      paragraphs: [
        'Je peux mettre cette politique à jour. Les changements importants se reflètent dans la date de mise à jour indiquée plus bas. Continuer d’utiliser le site après une mise à jour vaut acceptation de la politique révisée.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      paragraphs: ['Pour toute question, demande de correction ou plainte : Anthony Martins, responsable de la protection des renseignements personnels, ATechSolutions. Courriel : {email}. Téléphone : {phone}.'],
    },
  ] as readonly Section[],
};

export const termsPage = {
  title: 'Conditions de service | ATechSolutions',
  description: 'Conditions qui encadrent les services de TI d’ATechSolutions : tarifs, forfaits mensuels, paiement, annulation, responsabilité et droit applicable.',
  h1: 'Conditions de service',
  lead: 'Les conditions qui encadrent les services de TI offerts par ATechSolutions.',
  updated: 'Dernière mise à jour : 8 décembre 2026',
  disclaimer: 'Ce texte est fourni à titre informatif. Il ne constitue pas un avis juridique. Pour votre situation particulière, consultez un juriste.',
  sections: [
    {
      id: 'scope',
      title: 'Portée',
      paragraphs: [
        'Ces conditions s’appliquent à tous les services de TI fournis par ATechSolutions (exploitée par Anthony Martins) aux clients de la Rive-Nord, de Laval et des environs. En demandant ou en recevant mes services, vous les acceptez.',
      ],
    },
    {
      id: 'pricing',
      title: 'Services et tarifs',
      paragraphs: [
        'Les forfaits mensuels sont facturés par utilisateur, par mois, à partir des prix affichés sur la page des forfaits. Le travail hors forfait est facturé {onSite} l’heure sur place et {remote} l’heure à distance.',
        'Les heures hors forfait sont facturées par tranches de 15 minutes à distance et de 30 minutes sur place.',
      ],
    },
    {
      id: 'hardware',
      title: 'Matériel et frais de tiers',
      paragraphs: [
        'Le matériel, les licences logicielles et les services de tiers sont facturés au coût, plus 15 % de frais de manutention et d’approvisionnement. Je vous informe de tout coût de tiers avant l’achat. Je ne majore pas les garanties du fabricant ni les plans de service prolongés.',
      ],
    },
    {
      id: 'payment',
      title: 'Facturation et paiement',
      paragraphs: [
        'Les travaux ponctuels sont facturés à la fin du mandat. Les forfaits mensuels sont facturés au début de chaque période. Le paiement est dû dans les 14 jours civils suivant la facture. Des frais de retard de 2 % par mois peuvent s’appliquer aux comptes en souffrance. Je peux suspendre le service d’un compte en retard de plus de 30 jours.',
      ],
    },
    {
      id: 'client',
      title: 'Responsabilités du client',
      paragraphs: ['Le client est responsable de :'],
      items: [
        'fournir des renseignements exacts sur ses systèmes et son environnement ;',
        'accorder les accès nécessaires pour réaliser le travail ;',
        'conserver des sauvegardes à jour de ses données importantes avant tout travail de réparation ou de configuration, sauf si elles sont couvertes par son forfait ;',
        'respecter les licences des logiciels installés sur ses systèmes.',
      ],
    },
    {
      id: 'liability',
      title: 'Limitation de responsabilité',
      paragraphs: [
        'J’exécute mes services avec soin et compétence. Je ne suis toutefois pas responsable de :',
      ],
      items: [
        'la perte de données causée par une défaillance matérielle préexistante ;',
        'la perte de revenus d’entreprise attribuable à un problème de TI ou à un retard ;',
        'des dommages supérieurs au montant total payé pour le service en cause.',
      ],
      after: 'Je recommande fortement de maintenir des sauvegardes à jour avant tout mandat.',
    },
    {
      id: 'confidentiality',
      title: 'Confidentialité',
      paragraphs: [
        'Je ne divulgue à aucun tiers les systèmes, les données ni les renseignements d’affaires de mes clients sans leur consentement explicite, sauf si la loi l’exige. Le client s’engage à traiter comme confidentiels les procédés et outils propres à ATechSolutions qu’il rencontre pendant le service. Mon traitement des renseignements personnels est décrit dans la politique de confidentialité.',
      ],
    },
    {
      id: 'cancellation',
      title: 'Annulation et report de rendez-vous',
      paragraphs: [
        'Un rendez-vous peut être annulé ou reporté sans frais jusqu’à 24 heures à l’avance. Une annulation faite moins de 24 heures à l’avance peut entraîner des frais d’une heure de service. Je peux reporter un rendez-vous en cas d’imprévu.',
      ],
    },
    {
      id: 'plans',
      title: 'Forfaits mensuels',
      paragraphs: [
        'Les forfaits mensuels ont une durée minimale de {months} mois. Ensuite, le client peut y mettre fin moyennant un préavis écrit de {days} jours. Je peux modifier le prix d’un forfait moyennant un préavis de 60 jours.',
      ],
    },
    {
      id: 'ip',
      title: 'Propriété intellectuelle',
      paragraphs: [
        'Les scripts, la documentation et les configurations créés expressément pour le projet d’un client deviennent sa propriété après le paiement complet. Je conserve le droit d’utiliser pour d’autres clients les techniques et les connaissances générales acquises pendant le service.',
      ],
    },
    {
      id: 'law',
      title: 'Droit applicable',
      paragraphs: [
        'Ces conditions sont régies par les lois de la province de Québec et les lois fédérales applicables. Tout litige sera tranché par les tribunaux du Québec, dans le district judiciaire de Laval ou de Montréal.',
      ],
    },
    {
      id: 'contact',
      title: 'Questions sur ces conditions',
      paragraphs: ['Anthony Martins, ATechSolutions. Courriel : {email}. Téléphone : {phone}.'],
    },
  ] as readonly Section[],
};

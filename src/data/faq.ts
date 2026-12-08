// FAQ questions for /faq and /en/faq. Markers like {essentiel} are filled from plans.ts by FaqView.
// answer: null = PLACEHOLDER (Anthony has to answer); the page shows a visible marker and leaves the item out of FAQPage JSON-LD. Every answer is filled today.
// Answers marked "drafted" were written by Claude from docs/context and are to approve.

import type { Localized } from './business';

export interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized | null;
}

export const faq: readonly FaqItem[] = [
  {
    id: 'price',
    question: { fr: 'Combien ça coûte ?', en: 'How much does it cost?' },
    answer: {
      fr: 'Le prix est calculé par utilisateur, par mois, et affiché « à partir de ». Le forfait Essentiel commence à {essentiel}, le forfait Pro à {pro} et le forfait Complet à {complet}. Le travail hors forfait est facturé {onSite} l’heure sur place et {remote} l’heure à distance.',
      en: 'The price is per user, per month, and shown as “from”. The Essentiel plan starts at {essentiel}, Pro at {pro} and Complete at {complet}. Work outside the plans is billed at {onSite} an hour on site and {remote} an hour remote.',
    },
  },
  {
    id: 'contract',
    question: { fr: 'Y a-t-il un contrat à long terme ?', en: 'Is there a long-term contract?' },
    answer: {
      fr: 'L’engagement minimal est de {months} mois. Ensuite, un préavis écrit de {days} jours suffit pour y mettre fin.',
      en: 'The minimum term is {months} months. After that, {days} days’ written notice is enough to end it.',
    },
  },
  {
    id: 'clients',
    question: { fr: 'Pour quel type de bureau travaillez-vous ?', en: 'Which kind of office do you work with?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Pour les bureaux professionnels de 5 à 50 employés de la Rive-Nord et de Laval : comptables, notaires et avocats, courtiers d’assurance, agences immobilières, et bureaux d’ingénierie et de construction.',
      en: 'Professional offices of 5 to 50 staff on the North Shore and in Laval: accountants, notaries and lawyers, insurance brokers, real estate agencies, and engineering and construction offices.',
    },
  },
  {
    id: 'urgent',
    question: { fr: 'Comment vous joindre si j’ai besoin d’aide tout de suite ?', en: 'How do I reach you if I need help right away?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Appelez-moi au {phone}. {hours} Si le problème peut attendre un peu, vous pouvez aussi réserver une session de soutien à distance sur la page de soutien aux clients.',
      en: 'Call me at {phone}. {hours} If it can wait a little, you can also book a remote support session on the client support page.',
    },
  },
  {
    id: 'includes',
    question: { fr: 'Que comprend un forfait de TI gérées ?', en: 'What does a managed IT plan include?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Tous les forfaits comprennent la surveillance, les mises à jour, l’antivirus, le soutien à distance pendant les heures ouvrables, l’administration de Microsoft 365 et un inventaire de vos ordinateurs. Les sauvegardes, la configuration du courriel, les visites sur place et les examens de sécurité commencent avec Pro. La liste complète est sur la page des forfaits.',
      en: 'Every plan includes monitoring, updates, antivirus, remote help during business hours, Microsoft 365 administration and an inventory of your computers. Backups, email setup, on-site visits and security reviews start with Pro. The full list is on the plans page.',
    },
  },
  {
    id: 'managed-or-once',
    question: { fr: 'Offrez-vous seulement des forfaits mensuels ?', en: 'Do you only offer monthly plans?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Les forfaits mensuels sont le cœur de mon service. Le travail qui n’est pas couvert par votre forfait, par exemple un projet ponctuel, est facturé à l’heure : {onSite} l’heure sur place et {remote} l’heure à distance.',
      en: 'Monthly plans are the core of my service. Work your plan does not cover, such as a one-off project, is billed by the hour: {onSite} an hour on site and {remote} an hour remote.',
    },
  },
  {
    id: 'm365',
    question: { fr: 'Pouvez-vous m’aider avec Microsoft 365 ?', en: 'Can you help with Microsoft 365?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Oui. L’administration de Microsoft 365 est incluse dans tous les forfaits : utilisateurs, boîtes courriel, boîtes partagées, listes de distribution, licences et configuration de l’authentification multifacteur (MFA).',
      en: 'Yes. Microsoft 365 administration is included in every plan: users, mailboxes, shared mailboxes, distribution lists, licences and multi-factor authentication (MFA) setup.',
    },
  },
  {
    id: 'network',
    question: { fr: 'Pouvez-vous m’aider avec le réseau du bureau ?', en: 'Can you help with my office network?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Oui. Avec Pro et Complet, le pare-feu, les commutateurs et les points d’accès Wi-Fi sont surveillés pour détecter les pannes. La gestion de serveurs et de pare-feu est offerte à {deviceMonth} par appareil par mois. Un projet de réseau ou de Wi-Fi est du travail hors forfait, facturé à l’heure.',
      en: 'Yes. With Pro and Complet, the firewall, switches and Wi-Fi access points are watched for outages. Server and firewall management is available at {deviceMonth} per device per month. A network or Wi-Fi project is work outside the plans, billed by the hour.',
    },
  },
  {
    id: 'controls',
    question: { fr: 'Pouvez-vous améliorer nos accès et nos réglages de sécurité sans que ce soit compliqué ?', en: 'Can you improve our access and security settings without making it complicated?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Oui. La configuration de Microsoft 365 et de l’authentification multifacteur (MFA) fait partie de tous les forfaits. Avec Pro, je vous remets aussi deux fois par année une liste écrite de ce qui est en place et de ce que je recommande.',
      en: 'Yes. Microsoft 365 and multi-factor authentication (MFA) setup is part of every plan. With Pro, I also give you a written list twice a year of what is in place and what I recommend.',
    },
  },
  {
    id: 'remote-on-site',
    question: { fr: 'Offrez-vous du soutien à distance et sur place ?', en: 'Do you offer remote and on-site support?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Oui. Le soutien à distance est offert sur rendez-vous : vous réservez une heure sur la page de soutien aux clients, et il est inclus pendant les heures ouvrables. Les visites sur place sont incluses avec Pro et Complet, dans la limite des heures du forfait. Avec Essentiel, elles sont facturées {onSiteHour} l’heure.',
      en: 'Yes. Remote support is offered by appointment: you book a time on the client support page, and it is included during business hours. On-site visits are included with Pro and Complet, within the plan’s hours. With Essentiel, they are billed at {onSiteHour} an hour.',
    },
  },
  {
    id: 'assessment',
    question: { fr: 'Que se passe-t-il pendant le bilan informatique ?', en: 'What happens during the IT assessment?' },
    // adapted from the old site's FAQ to the new plans (2026-12-08)
    answer: {
      fr: 'Je viens à votre bureau pour passer en revue vos appareils et vos utilisateurs, votre courriel, votre réseau et vos sauvegardes. Le bilan informatique est gratuit et dure de {duration}. Vous recevez un court résumé écrit avec mes recommandations, sans pointage ni verdict de conformité. Les correctifs ne sont pas inclus et vous n’êtes pas obligé de continuer. Si vous voulez une revue plus complète, la revue informatique détaillée est payante : son prix dépend du nombre d’utilisateurs et il est crédité si vous signez un forfait dans les {creditDays} jours.',
      en: 'I come to your office to review your devices and users, your email, your network and your backups. The assessment is free and takes {duration}. You get a short written summary with my recommendations, with no score and no compliance verdict. Fixes are not included and you are under no obligation to continue. If you want a more complete review, the detailed IT review is paid: its price depends on the number of users and it is credited if you sign a plan within {creditDays} days.',
    },
  },
  {
    id: 'day-one',
    question: { fr: 'Que se passe-t-il le premier mois ?', en: 'What happens in the first month?' },
    // drafted
    answer: {
      fr: 'Je commence par évaluer vos systèmes à votre bureau, puis je corrige d’abord ce qui expose le plus votre bureau. Une fois vos systèmes stables, je prends en charge le quotidien et vous recevez un rapport mensuel en langage clair.',
      en: 'I start by assessing your systems at your office, then I fix first what exposes your office the most. Once your systems are stable, I take over day-to-day IT and you get a plain-language monthly report.',
    },
  },
  {
    id: 'insurer-form',
    question: { fr: 'Pouvez-vous m’aider avec le formulaire de mon assureur ?', en: 'Can you help with my insurer’s form?' },
    // set by Anthony 2026-12-08: he explains the technical questions; the client answers and signs. No promise of approval.
    answer: {
      fr: 'J’explique les questions techniques ; vous répondez et vous signez. Avec Complet, cette aide est incluse. Avec Essentiel et Pro, elle est facturée {questionnaireHour} l’heure. Je ne peux pas dire à l’avance ce qu’un assureur décidera.',
      en: 'I explain the technical questions; you answer and sign. With Complet, this help is included. With Essentiel and Pro, it is billed at {questionnaireHour}/h. I cannot tell in advance what an insurer will decide.',
    },
  },
  {
    id: 'legal-questions',
    question: { fr: 'Pouvez-vous m’aider avec la Loi 25 ou les questions juridiques ?', en: 'Can you help with Law 25 or legal questions?' },
    // set by Anthony 2026-12-08: referral only, no legal responsibility
    answer: {
      fr: 'La Loi 25 et les questions juridiques relèvent de votre avocat ou de votre responsable de la protection des renseignements personnels. Je peux leur décrire comment vos systèmes sont configurés.',
      en: 'Law 25 and legal questions go to your lawyer or privacy officer. I can tell them how your systems are set up.',
    },
  },
  {
    id: 'response-time',
    question: { fr: 'Quel est votre délai de réponse ?', en: 'How fast do you respond?' },
    // confirmed by Anthony 2026-12-08 (wording drafted by Claude: confirm 4 hours = first response, and whether it means business hours)
    answer: {
      fr: 'Je réponds en moins de 4 heures. Quand une visite sur place est nécessaire, elle a lieu le jour ouvrable suivant.',
      en: 'I respond within 4 hours. When an on-site visit is needed, it happens the next business day.',
    },
  },
  {
    id: 'on-site',
    question: { fr: 'Vous déplacez-vous à mon bureau ?', en: 'Do you come to my office?' },
    answer: {
      fr: 'Oui. Je suis à Sainte-Marthe-sur-le-Lac et je me déplace sur la Rive-Nord et à Laval. Le bilan informatique se fait sur place. Les travaux sur place hors forfait sont facturés {onSite} l’heure.',
      en: 'Yes. I am based in Sainte-Marthe-sur-le-Lac and I travel across the North Shore and Laval. The IT assessment is done on site. On-site work outside the plans is billed at {onSite} an hour.',
    },
  },
  {
    id: 'phone',
    question: { fr: 'Qui répond au téléphone ?', en: 'Who answers the phone?' },
    // from business.md: owner-operated, you talk to Anthony, not a call centre
    answer: {
      fr: 'C’est moi, Anthony. ATechSolutions est une entreprise à propriétaire-exploitant : il n’y a pas de centre d’appels.',
      en: 'I do, Anthony. ATechSolutions is owner-operated: there is no call centre.',
    },
  },
  {
    id: 'away',
    question: { fr: 'Que se passe-t-il si Anthony est absent ou malade ?', en: 'What if Anthony is away or sick?' },
    // confirmed by Anthony 2026-12-08
    answer: {
      fr: 'Quelqu’un d’autre prend le relais, et je reste joignable par téléphone.',
      en: 'Someone else covers for me, and I stay reachable by phone.',
    },
  },
  {
    id: 'data',
    question: { fr: 'Où sont stockées mes données ?', en: 'Where is my data stored?' },
    // confirmed by Anthony 2026-12-08
    answer: {
      fr: 'Vos données et vos sauvegardes sont stockées là où vous le voulez. Si elles sont sur place, nous pouvons les examiner à votre bureau. Si vous préférez les garder hors site, nous examinons les options ensemble.',
      en: 'Your data and backups are stored where you want them. If they are on site, we can review them at your office. If you prefer them off site, we review the options together.',
    },
  },
  {
    id: 'switching',
    question: { fr: 'Puis-je changer de fournisseur TI ?', en: 'Can I switch from another IT provider?' },
    // drafted from the Évaluer / Stabiliser / Gérer process; no claim about contacting the old provider
    answer: {
      fr: 'Oui. On commence par un bilan informatique : je vérifie ce qui est en place, je consigne vos systèmes et vos accès, puis je corrige d’abord ce qui présente le plus de risques. Quand tout est stable, je prends en charge le quotidien.',
      en: 'Yes. We start with an IT assessment: I check what is in place, document your systems and access, then fix the riskiest items first. Once everything is stable, I take over day-to-day IT.',
    },
  },
  {
    id: 'home-users',
    question: { fr: 'Offrez-vous du soutien aux particuliers ?', en: 'Do you support home users?' },
    // confirmed by Anthony 2026-12-08 (no-contract wording from the old residential page)
    answer: {
      fr: 'Oui. J’offre du soutien à distance et sur place aux particuliers, sans contrat.',
      en: 'Yes. I offer remote and on-site support for home users, with no contract.',
    },
  },
];

export const hasFaq = (): boolean => faq.length > 0;

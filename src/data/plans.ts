// Plans and pricing. Rules: docs/context/plans.md. Prices here must match that file (npm run check:context).
// Inclusions come from Anthony's tier guide (2026-12-08); a null list would show a visible PLACEHOLDER marker.

import type { Localized } from './business';
import { formatPrice, fill } from '../i18n/format';
import { detailedReview, bandLabel } from './bands';

export type PlanId = 'essentiel' | 'pro' | 'complet';

export interface Plan {
  id: PlanId;
  name: Localized;
  /** CAD per user per month, shown as "à partir de" / "from". */
  pricePerUserMonth: number;
  highlighted: boolean;
  /** One sentence on what the plan is. */
  summary: Localized;
  /** Who the plan fits. */
  fits: Localized;
  /** "Everything in the plan below, plus:" line for the card and the full list. */
  includesAll: Localized | null;
  /** 4 to 6 items for the cards. */
  shortInclusions: Localized<string[]> | null;
  /** Full list for /forfaits and the comparison table. */
  fullInclusions: Localized<string[]> | null;
  notIncluded: Localized<string[]> | null;
}

// Text from Anthony's tier guide (2026-12-08). Money amounts are markers filled from planRates below.
interface Item { id: string; fr: string; en: string }

const items = {
  monitoring: { id: 'monitoring', fr: 'Surveillance : un agent sur chaque ordinateur signale le disque, la mémoire, les mises à jour échouées et les appareils hors ligne. Les alertes sont examinées et traitées pendant les heures ouvrables.', en: 'Monitoring: an agent on every computer reports disk, memory, failed updates and offline devices. Alerts are reviewed and handled during business hours.' },
  patching: { id: 'patching', fr: 'Correctifs : mises à jour de Windows et des applications courantes (navigateurs, lecteurs PDF, Zoom et semblables) chaque mois, et mises à jour de sécurité urgentes des fournisseurs appliquées dès que possible.', en: 'Patching: Windows updates and common applications (browsers, PDF readers, Zoom and similar) on a monthly schedule, with urgent vendor security updates applied as soon as practical.' },
  antivirus: { id: 'antivirus', fr: 'Antivirus : Microsoft Defender ou un antivirus d’entreprise équivalent, tenu à jour et vérifié.', en: 'Antivirus: Microsoft Defender or an equivalent business antivirus, kept up to date and checked.' },
  helpdesk: { id: 'helpdesk', fr: 'Soutien à distance illimité pendant les heures ouvrables, par téléphone, courriel ou portail, avec une réponse en 4 heures ouvrables.', en: 'Remote help desk: unlimited during business hours, by phone, email or portal, with a response within 4 business hours.' },
  m365: { id: 'm365', fr: 'Administration de Microsoft 365 : utilisateurs, boîtes courriel, boîtes partagées, listes de distribution, licences et configuration de l’authentification multifacteur (MFA).', en: 'Microsoft 365 administration: users, mailboxes, shared mailboxes, distribution lists, licence assignment and MFA setup.' },
  userChanges: { id: 'userChanges', fr: 'Changements d’utilisateurs : réinitialisation de mots de passe, ajout et retrait d’utilisateurs et de leurs accès.', en: 'User changes: password resets, and adding or removing users and their access.' },
  inventory: { id: 'inventory', fr: 'Inventaire : la liste de chaque ordinateur, de sa garantie et de ses logiciels.', en: 'Inventory: a list of every computer, its warranty and its software.' },
  vendorContact: { id: 'vendorContact', fr: 'Contact avec les fournisseurs : appels au fournisseur Internet, à l’entreprise d’imprimantes et au fournisseur de téléphonie au nom du client.', en: 'Vendor contact: calls to the internet provider, printer company and phone vendor on the client’s behalf.' },
  annualReview: { id: 'annualReview', fr: 'Revue annuelle : une rencontre par année sur l’état du réseau et ce qu’il faut remplacer.', en: 'Annual review: one meeting a year on the state of the network and what to replace.' },
  backups: { id: 'backups', fr: 'Sauvegardes : Microsoft 365 (courriel, OneDrive, SharePoint, Teams) et ordinateurs, par un service de sauvegarde reconnu, avec une copie hors site au Canada conservée 1 an. Les sauvegardes sont vérifiées chaque jour ouvrable et les échecs sont corrigés le jour ouvrable suivant.', en: 'Backups: Microsoft 365 (mail, OneDrive, SharePoint, Teams) and computer backups through an established backup service, with a copy stored offsite in Canada and kept for 1 year. Backup jobs are checked every business day and failures are fixed the next business day.' },
  emailSetup: { id: 'emailSetup', fr: 'Configuration du courriel : le filtrage inclus dans Microsoft 365 (ou un service de filtrage) configuré, avec SPF, DKIM et DMARC en place et vérifiés.', en: 'Email setup: the email filtering included in Microsoft 365 (or a filtering service) configured, with SPF, DKIM and DMARC set up and checked.' },
  securityReview: { id: 'securityReview', fr: 'Examen des bonnes pratiques de sécurité : deux fois par année, une liste écrite de ce qui est en place et de ce qui est recommandé (MFA, comptes administrateurs, mises à jour, vieux équipements, sauvegardes).', en: 'Security best-practice review: twice a year, a written list of what is in place and what is recommended (MFA, admin accounts, updates, old equipment, backups).' },
  fasterResponse: { id: 'fasterResponse', fr: 'Réponse plus rapide : réponse à distance en 1 heure ouvrable.', en: 'Faster response: remote response within 1 business hour.' },
  onSite: { id: 'onSite', fr: 'Visites sur place : pour les problèmes couverts par le forfait, le jour ouvrable suivant, jusqu’à 4 heures par mois par tranche de 10 utilisateurs. Les heures additionnelles sont facturées {onSiteHour} l’heure. Les heures non utilisées ne se reportent pas.', en: 'On-site visits: for problems the plan covers, next business day, up to 4 hours a month per 10 users. Hours above that are billed at {onSiteHour}/h. Unused hours do not carry over.' },
  networkMonitoring: { id: 'networkMonitoring', fr: 'Surveillance du réseau : le pare-feu, les commutateurs et les points d’accès Wi-Fi sont surveillés pour détecter les pannes.', en: 'Network monitoring: the firewall, switches and Wi-Fi access points are watched for outages.' },
  softwareVendors: { id: 'softwareVendors', fr: 'Fournisseurs de logiciels d’affaires : ATechSolutions ouvre et suit les billets auprès du fournisseur du logiciel de comptabilité, de notariat ou d’estimation.', en: 'Business software vendors: ATechSolutions opens and follows tickets with the accounting, notarial or estimating software vendor.' },
  firstResponse: { id: 'firstResponse', fr: 'Premiers gestes si quelque chose semble anormal : déconnecter les ordinateurs touchés, réinitialiser les mots de passe, restaurer à partir des sauvegardes, et appeler votre assureur ou une firme de sécurité (jusqu’à 2 heures).', en: 'First steps if something looks wrong: disconnect affected computers, reset passwords, restore from backup, and call your insurer or a security firm (up to 2 hours).' },
  reviewsTwice: { id: 'reviewsTwice', fr: 'Revues : deux fois par année, avec un budget TI sur 12 mois.', en: 'Reviews: twice a year, with a 12-month IT budget.' },
  testedBackups: { id: 'testedBackups', fr: 'Sauvegardes mises à l’essai : un test de restauration chaque trimestre, avec un court rapport écrit. La copie hors site utilise l’option de stockage protégé du service de sauvegarde : elle ne peut pas être supprimée pendant une période déterminée.', en: 'Tested backups: a restore test every quarter, with a short written report. The offsite copy uses the backup service’s protected storage option, so it cannot be deleted for a set period.' },
  questionnaireHelp: { id: 'questionnaireHelp', fr: 'Questionnaire de l’assureur : à chaque renouvellement, j’explique les questions techniques ; vous répondez et vous signez.', en: 'Insurer’s questionnaire: at each renewal, I explain the technical questions; you answer and sign.' },
  awarenessTraining: { id: 'awarenessTraining', fr: 'Formation de sensibilisation : de courts modules de formation pour le personnel, par une plateforme de formation tierce.', en: 'Security awareness training: short training modules for staff through a third-party training platform.' },
  adminReview: { id: 'adminReview', fr: 'Revue des accès administrateurs : chaque trimestre, vérification de qui détient des droits d’administrateur, avec des comptes administrateurs distincts.', en: 'Admin access review: a quarterly check of who holds admin rights, with separate admin accounts.' },
  securityReviewQuarterly: { id: 'securityReviewQuarterly', fr: 'Examen des bonnes pratiques de sécurité : chaque trimestre plutôt que deux fois par année.', en: 'Security best-practice review: every quarter instead of twice a year.' },
  priorityOnSite: { id: 'priorityOnSite', fr: 'Visites sur place prioritaires : le jour même (en 4 heures ouvrables), jusqu’à 8 heures par mois par tranche de 10 utilisateurs. Les heures additionnelles sont facturées {onSiteHour} l’heure.', en: 'Priority on-site: the same day (within 4 business hours), up to 8 hours a month per 10 users. Hours above that are billed at {onSiteHour}/h.' },
  afterHours: { id: 'afterHours', fr: 'Urgences hors des heures ouvrables, par téléphone : 2 interventions par année incluses pour une panne, facturées selon le forfait au-delà.', en: 'After-hours emergencies by phone: 2 call-outs a year included for an outage, billed per the plan beyond that.' },
  newComputers: { id: 'newComputers', fr: 'Nouveaux ordinateurs : 5 configurations de nouveaux ordinateurs par année incluses.', en: 'New computers: 5 new computer setups a year included.' },
  reviewsQuarterly: { id: 'reviewsQuarterly', fr: 'Revues trimestrielles : planification TI et budget chaque trimestre.', en: 'Quarterly reviews: IT planning and budget every quarter.' },
} satisfies Record<string, Item>;

const notItems = {
  anyBackup: { id: 'anyBackup', fr: 'Sauvegardes de tout type', en: 'Backups of any kind' },
  emailFiltering: { id: 'emailFiltering', fr: 'Filtrage du courriel et configuration de DMARC', en: 'Email filtering and DMARC setup' },
  securityReviews: { id: 'securityReviews', fr: 'Examens des bonnes pratiques de sécurité', en: 'Security best-practice reviews' },
  onSite: { id: 'onSite', fr: 'Visites sur place, facturées au tarif du forfait de {onSiteHour} l’heure', en: 'On-site visits, billed at the plan rate of {onSiteHour}/h' },
  questionnaires: { id: 'questionnaires', fr: 'Explication des questions techniques du questionnaire de l’assureur, facturée {questionnaireHour} l’heure', en: 'Explaining the technical questions on the insurer’s questionnaire, billed at {questionnaireHour}/h' },
  afterHours: { id: 'afterHours', fr: 'Urgences hors des heures ouvrables, facturées selon le forfait', en: 'After-hours emergencies, billed per the plan' },
  afterHoursBeyond: { id: 'afterHoursBeyond', fr: 'Urgences hors des heures ouvrables au-delà des 2 incluses, facturées selon le forfait', en: 'After-hours emergencies beyond the 2 included, billed per the plan' },
  devices: { id: 'devices', fr: 'Gestion de serveurs et de pare-feu, offerte à {deviceMonth} par appareil par mois', en: 'Server and firewall management, available at {deviceMonth} per device per month' },
  restoreTests: { id: 'restoreTests', fr: 'Tests de restauration trimestriels', en: 'Quarterly restore tests' },
  investigation: { id: 'investigation', fr: 'Enquête sur une brèche, confiée à l’équipe de l’assureur ou à une firme de sécurité', en: 'Breach investigation, handled by the insurer’s breach team or a security firm' },
  investigationComplet: { id: 'investigationComplet', fr: 'Enquête sur une brèche, confiée à l’équipe de l’assureur ou à une firme de sécurité', en: 'Breach investigation, handled by the insurer’s breach team or a security firm' },
  monitoring247: { id: 'monitoring247', fr: 'Surveillance des menaces 24 h sur 24 par un partenaire, offerte en option', en: '24/7 threat monitoring by a partner, available as an add-on' },
  legal: { id: 'legal', fr: 'Conseils juridiques : ATechSolutions n’est pas un cabinet d’avocats', en: 'Legal advice: ATechSolutions is not a law firm' },
} satisfies Record<string, Item>;

type Key<T> = keyof T;
const pick = <T extends Record<string, Item>>(src: T, keys: Key<T>[]): Item[] => keys.map((k) => src[k]);

const essentielFull = pick(items, ['monitoring', 'patching', 'antivirus', 'helpdesk', 'm365', 'userChanges', 'inventory', 'vendorContact', 'annualReview']);
// Pro replaces the annual review with two reviews a year.
const proFull = [
  ...essentielFull.filter((i) => i.id !== 'annualReview'),
  ...pick(items, ['backups', 'emailSetup', 'securityReview', 'fasterResponse', 'onSite', 'networkMonitoring', 'softwareVendors', 'firstResponse', 'reviewsTwice']),
];
// Complet replaces the on-site visits, the reviews and the twice-a-year security review with its own versions.
const completFull = [
  ...proFull.filter((i) => !['onSite', 'reviewsTwice', 'securityReview'].includes(i.id)),
  ...pick(items, ['testedBackups', 'questionnaireHelp', 'awarenessTraining', 'adminReview', 'securityReviewQuarterly', 'priorityOnSite', 'afterHours', 'newComputers', 'reviewsQuarterly']),
];

const essentielShort = pick(items, ['monitoring', 'patching', 'antivirus', 'helpdesk', 'm365', 'annualReview']);
const proShort = pick(items, ['backups', 'emailSetup', 'securityReview', 'fasterResponse', 'onSite', 'firstResponse']);
const completShort = pick(items, ['testedBackups', 'questionnaireHelp', 'awarenessTraining', 'priorityOnSite', 'afterHours', 'adminReview']);

const essentielNot = pick(notItems, ['anyBackup', 'emailFiltering', 'securityReviews', 'onSite', 'questionnaires', 'afterHours', 'devices']);
const proNot = pick(notItems, ['restoreTests', 'questionnaires', 'investigation', 'monitoring247', 'afterHours', 'devices']);
const completNot = pick(notItems, ['investigationComplet', 'legal', 'monitoring247', 'afterHoursBeyond', 'devices']);

/** Rates quoted inside the plan texts (Anthony's tier guide, 2026-12-08). */
export const planRates = {
  /** Extra on-site hours for a client on a plan, CAD per hour. */
  onSiteHour: 100,
  /** Help with insurance questionnaires on Essentiel and Pro, CAD per hour. */
  questionnaireHour: 110,
  /** Projects, and explaining the technical questions on an insurer's questionnaire, CAD per hour. */
  projectHour: 110,
  /** Server or firewall management, CAD per device per month. */
  deviceMonth: 150,
} as const;

const marks = (loc: 'fr' | 'en') => Object.fromEntries(Object.entries(planRates).map(([k, v]) => [k, formatPrice(v, loc)]));
const list = (src: Item[]): Localized<string[]> => ({
  fr: src.map((i) => fill(i.fr, marks('fr'))),
  en: src.map((i) => fill(i.en, marks('en'))),
});

/** Optional add-on, resold from an established security provider. Priced by quote (confirmed 2026-12-08). */
export const addOn = {
  price: null as number | null, // null = "quoted" (Sur soumission / Quoted); set a CAD per user per month number to show a price
} as const;

export const plans: readonly Plan[] = [
  {
    id: 'essentiel',
    name: { fr: 'Essentiel', en: 'Essentiel' },
    pricePerUserMonth: 65,
    highlighted: false,
    summary: {
      fr: 'Essentiel garde les ordinateurs du bureau surveillés, à jour et soutenus à distance, pour les bureaux qui ont surtout besoin que tout continue de fonctionner.',
      en: 'Essentiel keeps an office’s computers monitored, patched and supported remotely, for offices that mostly need things kept running.',
    },
    fits: {
      fr: 'Bureaux de 5 à 10 employés avec peu de données sensibles. Tout bureau qui détient des dossiers clients devrait avoir des sauvegardes, qui commencent avec Pro.',
      en: 'Offices of 5 to 10 staff with little sensitive data. Any office that holds client files should have backups, which start at Pro.',
    },
    includesAll: null,
    shortInclusions: list(essentielShort),
    fullInclusions: list(essentielFull),
    notIncluded: list(essentielNot),
  },
  {
    id: 'pro',
    name: { fr: 'Pro', en: 'Pro' },
    pricePerUserMonth: 95,
    highlighted: true, // recommended
    summary: {
      fr: 'Pro ajoute les sauvegardes, la configuration du courriel, les visites sur place et un examen régulier des bonnes pratiques de sécurité. C’est le forfait que je recommande par défaut.',
      en: 'Pro adds backups, email setup, on-site visits and regular security best-practice reviews. It is the plan to recommend by default.',
    },
    fits: {
      fr: 'La plupart des bureaux de 5 à 50 employés : agences immobilières, bureaux d’ingénierie et de construction, et cabinets professionnels.',
      en: 'Most offices of 5 to 50 staff: real estate agencies, engineering and construction offices, and professional firms.',
    },
    includesAll: { fr: 'Tout ce qui est dans Essentiel, plus :', en: 'Everything in Essentiel, plus:' },
    shortInclusions: list(proShort),
    fullInclusions: list(proFull),
    notIncluded: list(proNot),
  },
  {
    id: 'complet',
    name: { fr: 'Complet', en: 'Complet' },
    pricePerUserMonth: 125,
    highlighted: false,
    summary: {
      fr: 'Complet ajoute des sauvegardes mises à l’essai, plus de temps sur place, des urgences hors des heures ouvrables et l’explication des questions techniques du questionnaire de l’assureur, pour les bureaux qui détiennent des dossiers clients sensibles.',
      en: 'Complet adds tested backups, more on-site time, after-hours emergencies and an explanation of the technical questions on the insurer’s questionnaire, for offices that hold sensitive client files.',
    },
    fits: {
      fr: 'Cabinets de comptables, notaires, bureaux d’avocats, courtiers d’assurance, et tout bureau qui détient des dossiers clients sensibles ou reçoit des questions détaillées de son assureur.',
      en: 'Accounting firms, notaries, law offices, insurance brokers, and any office that holds sensitive client files or gets detailed questions from its insurer.',
    },
    includesAll: { fr: 'Tout ce qui est dans Pro, plus :', en: 'Everything in Pro, plus:' },
    shortInclusions: list(completShort),
    fullInclusions: list(completFull),
    notIncluded: list(completNot),
  },
];

export const contract = {
  minimumMonths: 3,
  noticeDays: 30, // written notice after the minimum term
  writtenNotice: true,
} as const;

/** Work outside plans, CAD per hour. */
export const hourlyRates = {
  onSite: 125,
  remote: 110,
} as const;


/**
 * Free IT assessment (Bilan informatique), set by Anthony 2026-12-08: 1 to 2 hours on site plus a short written summary with
 * recommendations. No score, no compliance verdict. Always free (no `price` field on purpose).
 */
export const assessment = {
  durationHours: { min: 1, max: 2 } as { min: number; max: number } | null,
  deliverables: {
    fr: [
      'Visite sur place de 1 à 2 heures',
      'Court résumé écrit avec mes recommandations',
    ],
    en: [
      'On-site visit of 1 to 2 hours',
      'Short written summary with my recommendations',
    ],
  },
} as const;

/** Paid detailed IT review (not a security audit). Bands and prices live in bands.ts, shared with the assessment form. */
export { detailedReview };

/** Rows for the pricing table: band label and formatted price. */
export function detailedReviewTiers(locale: 'fr' | 'en') {
  return detailedReview.tiers.map((t) => ({ users: bandLabel(t.id, locale), price: formatPrice(t.price, locale) }));
}

/** Comparison table on /forfaits. A cell is true (included), false (not included) or a short text per language. */
type Cell = boolean | Localized;
export interface CompareRow {
  label: Localized;
  cells: Record<PlanId, Cell>;
}
const all = (v: Cell): Record<PlanId, Cell> => ({ essentiel: v, pro: v, complet: v });
const m = (loc: 'fr' | 'en') => marks(loc);
const t = (fr: string, en: string): Localized => ({ fr: fill(fr, m('fr')), en: fill(en, m('en')) });

export const comparison: readonly CompareRow[] = [
  { label: t('Surveillance des ordinateurs', 'Computer monitoring'), cells: all(true) },
  { label: t('Correctifs Windows et applications', 'Windows and application patching'), cells: all(true) },
  { label: t('Antivirus', 'Antivirus'), cells: all(true) },
  {
    label: t('Soutien à distance (heures ouvrables)', 'Remote help desk (business hours)'),
    cells: { essentiel: t('Réponse en 4 heures ouvrables', 'Response within 4 business hours'), pro: t('Réponse en 1 heure ouvrable', 'Response within 1 business hour'), complet: t('Réponse en 1 heure ouvrable', 'Response within 1 business hour') },
  },
  { label: t('Administration de Microsoft 365', 'Microsoft 365 administration'), cells: all(true) },
  { label: t('Changements d’utilisateurs', 'User changes'), cells: all(true) },
  { label: t('Inventaire des ordinateurs', 'Computer inventory'), cells: all(true) },
  { label: t('Contact avec les fournisseurs', 'Vendor contact'), cells: all(true) },
  {
    label: t('Revue de l’état du réseau et du budget TI', 'Network review and IT budget'),
    cells: { essentiel: t('1 par année', 'Once a year'), pro: t('2 par année', 'Twice a year'), complet: t('Chaque trimestre', 'Every quarter') },
  },
  { label: t('Sauvegardes (Microsoft 365 et ordinateurs)', 'Backups (Microsoft 365 and computers)'), cells: { essentiel: false, pro: true, complet: true } },
  { label: t('Tests de restauration, avec rapport écrit', 'Restore tests, with a written report'), cells: { essentiel: false, pro: false, complet: t('Chaque trimestre', 'Every quarter') } },
  { label: t('Configuration du courriel (SPF, DKIM, DMARC)', 'Email setup (SPF, DKIM, DMARC)'), cells: { essentiel: false, pro: true, complet: true } },
  {
    label: t('Examen des bonnes pratiques de sécurité', 'Security best-practice review'),
    cells: { essentiel: false, pro: t('2 par année', 'Twice a year'), complet: t('Chaque trimestre', 'Every quarter') },
  },
  { label: t('Surveillance du réseau (pare-feu, Wi-Fi)', 'Network monitoring (firewall, Wi-Fi)'), cells: { essentiel: false, pro: true, complet: true } },
  { label: t('Billets auprès des fournisseurs de logiciels d’affaires', 'Tickets with business software vendors'), cells: { essentiel: false, pro: true, complet: true } },
  { label: t('Premiers gestes si quelque chose semble anormal (jusqu’à 2 heures)', 'First steps if something looks wrong (up to 2 hours)'), cells: { essentiel: false, pro: true, complet: true } },
  {
    label: t('Visites sur place', 'On-site visits'),
    cells: {
      essentiel: t('Facturées {onSiteHour} l’heure', 'Billed at {onSiteHour}/h'),
      pro: t('Jour ouvrable suivant, jusqu’à 4 heures par mois par tranche de 10 utilisateurs', 'Next business day, up to 4 hours a month per 10 users'),
      complet: t('Le jour même, jusqu’à 8 heures par mois par tranche de 10 utilisateurs', 'Same day, up to 8 hours a month per 10 users'),
    },
  },
  {
    label: t('Questionnaire de l’assureur : explication des questions techniques', 'Insurer’s questionnaire: explaining the technical questions'),
    cells: { essentiel: t('{questionnaireHour} l’heure', '{questionnaireHour}/h'), pro: t('{questionnaireHour} l’heure', '{questionnaireHour}/h'), complet: t('Incluse', 'Included') },
  },
  { label: t('Formation de sensibilisation du personnel', 'Staff awareness training'), cells: { essentiel: false, pro: false, complet: true } },
  { label: t('Revue des accès administrateurs', 'Admin access review'), cells: { essentiel: false, pro: false, complet: t('Chaque trimestre', 'Every quarter') } },
  { label: t('Urgences hors des heures ouvrables, par téléphone', 'After-hours emergencies, by phone'), cells: { essentiel: false, pro: false, complet: t('2 par année incluses', '2 a year included') } },
  { label: t('Configuration de nouveaux ordinateurs', 'New computer setups'), cells: { essentiel: false, pro: false, complet: t('5 par année', '5 a year') } },
];

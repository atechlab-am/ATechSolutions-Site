// The five target sectors (docs/context/business.md). Exactly five; no others.
// Icons are Lucide names (line style). Slugs are French on French pages, English on English pages.

import type { Localized } from './business';

export interface Sector {
  id: string;
  name: Localized;
  slug: Localized;
  icon: string; // Lucide icon name
  painPoint: Localized;
}

export const sectors: readonly Sector[] = [
  {
    id: 'accountants',
    name: { fr: 'Comptables', en: 'Accountants' },
    slug: { fr: 'comptables', en: 'accountants' },
    icon: 'calculator',
    painPoint: {
      fr: 'Les dossiers clients sont confidentiels et les échéances fiscales ne tolèrent aucune panne.',
      en: 'Client files are confidential and tax deadlines leave no room for downtime.',
    },
  },
  {
    id: 'notaries-lawyers',
    name: { fr: 'Notaires et avocats', en: 'Notaries and lawyers' },
    slug: { fr: 'notaires-avocats', en: 'notaries-lawyers' },
    icon: 'scale',
    painPoint: {
      fr: 'Le secret professionnel exige des courriels et des dossiers protégés, avec des preuves à l’appui.',
      en: 'Professional secrecy requires protected email and files, with proof to back it up.',
    },
  },
  {
    id: 'insurance-brokers',
    name: { fr: 'Courtiers d’assurance', en: 'Insurance brokers' },
    slug: { fr: 'courtiers-assurance', en: 'insurance-brokers' },
    icon: 'shield-check',
    painPoint: {
      fr: 'Vous conseillez vos clients sur le risque, mais votre propre assureur pose des questions techniques auxquelles vous devez répondre.',
      en: 'You advise clients on risk, yet your own insurer asks technical questions you have to answer.',
    },
  },
  {
    id: 'real-estate',
    name: { fr: 'Agences immobilières', en: 'Real estate agencies' },
    slug: { fr: 'agences-immobilieres', en: 'real-estate-agencies' },
    icon: 'house',
    painPoint: {
      fr: 'Les courtiers travaillent sur leurs propres appareils et partagent des renseignements personnels en dehors du bureau.',
      en: 'Agents work on their own devices and share personal information outside the office.',
    },
  },
  {
    id: 'engineering-construction',
    name: { fr: 'Bureaux d’ingénierie et de construction', en: 'Engineering and construction offices' },
    slug: { fr: 'ingenierie-construction', en: 'engineering-construction' },
    icon: 'hard-hat',
    painPoint: {
      fr: 'Les plans et les gros fichiers circulent entre le bureau et les chantiers, et une panne arrête tout le monde.',
      en: 'Drawings and large files move between the office and job sites, and an outage stops everyone.',
    },
  },
];

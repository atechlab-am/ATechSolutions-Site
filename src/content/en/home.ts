// Page copy: home, English. Same keys as content/fr/home.ts (checked by the type).
import type { home as fr } from '../fr/home';

type Shape<T> = T extends readonly (infer U)[]
  ? readonly Shape<U>[]
  : T extends object
    ? { readonly [K in keyof T]: Shape<T[K]> }
    : string;

export const home: Shape<typeof fr> = {
  title: 'Managed IT for professional offices | ATechSolutions',
  description:
    'Managed IT for professional offices of 5 to 50 staff on the North Shore, from a local technician who comes to you.',
  h1: 'Your IT department, without the hire.',
  lead: 'Managed IT for professional offices of 5 to 50 staff on the North Shore, from a local technician who comes to you.',
  hero: {
  },
  proof: {
    label: 'At a glance',
    years: '{years} years of experience',
    bilingual: 'Bilingual service, French first',
    onSite: 'On site across the North Shore',
    rating: 'Google rating: {value} out of 5 ({count} reviews)',
  },
  pains: {
    title: 'What is probably already on your mind',
    items: [
      {
        icon: 'shield-check',
        title: 'Your insurer’s questionnaire',
        text: 'Your insurer asks technical questions about backups, multi-factor authentication and updates. I explain the technical questions on the form; you answer and sign.',
      },
      {
        icon: 'clock',
        title: 'Downtime that costs billable hours',
        text: 'When the network, email or a workstation goes down, your staff wait and so do your clients. An outage avoided is worth more than an outage fixed fast.',
      },
    ],
  },
  sectors: {
    title: 'IT built for your type of office',
    intro: 'Five sectors, each with its own rules, deadlines and risks.',
    linkLabel: 'See this sector',
  },
  plans: {
    title: 'Three plans, one price per user',
    intro: 'A clear monthly price per user. No surprises on the invoice.',
    badge: 'Recommended',
    from: 'from',
    unit: 'per user, per month',
    linkLabel: 'See the details',
    placeholderText: 'Inclusions coming (from Anthony’s plan guide).',
    contractNote:
      '{months}-month minimum, then {days} days’ written notice. Work outside the plans: {onSite} an hour on site, {remote} an hour remote.',
    allPlans: 'Compare all plans',
  },
  steps: {
    title: 'How it works',
    intro: 'Three steps, no jargon.',
    items: [
      { name: 'Assess', text: 'I come to your office, go through your systems and hand you a short written summary.' },
      { name: 'Stabilize', text: 'We fix first what exposes your office, in order of risk.' },
      { name: 'Manage', text: 'I run your IT day to day and you get a plain-language monthly report.' },
    ],
  },
  covers: {
    title: 'What the plans cover',
    intro: 'All three plans start from the same base. Backups, on-site visits and security reviews start with Pro.',
    items: [
      { icon: 'activity', title: 'Monitoring and patching', text: 'Your computers are monitored and updates are installed for you.' },
      { icon: 'headset', title: 'Helpdesk', text: 'A computer or email problem? Your staff have someone to call.' },
      { icon: 'file-text', title: 'Microsoft 365', text: 'Users, mailboxes, licences and multi-factor authentication managed for you.' },
      { icon: 'hard-drive', title: 'Backups (Pro and Complet)', text: 'Microsoft 365 and computers backed up, with an offsite copy in Canada.' },
      { icon: 'map-pin', title: 'On-site visits (Pro and Complet)', text: 'I come to your office for the problems your plan covers.' },
      { icon: 'chart-column', title: 'Regular reviews', text: 'Meetings on the state of the network, what to replace and your IT budget.' },
    ],
  },
  about: {
    title: 'Who I am',
    text: 'I’m Anthony Martins, owner and operator of ATechSolutions in Sainte-Marthe-sur-le-Lac. I have {years} years of IT experience and I work alone: when you call, I’m the one who answers. And when someone needs to come on site, I’m the one who shows up.',
    linkLabel: 'Learn more about me',
  },
  testimonials: {
    title: 'What my clients say',
  },
  cta: {
    title: 'Start with a free IT assessment',
    text: 'I come to your office, look at your IT and hand you a short written summary with my recommendations.',
    price: 'Price:',
    duration: 'Duration:',
    free: 'Free',
    book: 'Book my IT assessment',
    checklist: {
      title: 'Cyber insurance checklist',
      text: 'A simple list to see where your office stands before you talk to me.',
    },
  },
};

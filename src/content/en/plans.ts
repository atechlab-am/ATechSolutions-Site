// Page copy: /en/plans, English. Same keys as content/fr/plans.ts.
export const plansPage = {
  title: 'Plans and pricing | ATechSolutions',
  description:
    'Three managed IT plans with a clear price per user: Essentiel, Pro and Complet. {months}-month minimum, then {days} days’ written notice.',
  h1: 'Plans and pricing',
  lead: 'A clear monthly price per user, shown as “from”. No surprises on the invoice.',
  cardsTitle: 'The three plans',
  badge: 'Recommended',
  from: 'from',
  unit: 'per user, per month',
  placeholderText: 'Inclusions coming (from Anthony’s plan guide).',
  compare: {
    title: 'Compare the plans',
    caption: 'Comparison of the Essentiel, Pro and Complet plans',
    feature: 'What is included',
    priceRow: 'Price per user, per month',
    inclusionsRow: 'Inclusions',
    included: 'Included',
    notIncluded: 'Not included',
  },
  fits: {
    title: 'Who each plan fits',
    intro: 'A starting point for choosing. The free IT assessment confirms the right plan for your office.',
    label: 'Fits:',
  },
  addOn: {
    title: 'Optional add-on: 24/7 threat monitoring through a partner',
    text: 'For clients who want 24/7 threat monitoring, ATechSolutions resells a monitoring service from an established security provider (for example Huntress or a similar vendor). The provider does the monitoring; I set it up and stay your point of contact.',
    priceLabel: 'Price:',
    unit: 'per user, per month',
    quoted: 'Quoted',
  },
  notIncluded: {
    title: 'What is not included',
    intro: 'So everything is clear from the start, here is what each plan does not cover.',
    placeholderText: 'Exclusions coming (from Anthony’s plan guide).',
  },
  outside: {
    title: 'Work outside the plans',
    intro: 'Anything your plan does not cover is billed by the hour.',
    onSite: 'On site (no plan)',
    remote: 'Remote (no plan)',
    planOnSite: 'On site for a client on a plan, including hours above the plan',
    projects: 'Projects, and explaining the technical questions on your insurer’s questionnaire',
    perHour: 'an hour',
  },
  contract: {
    title: 'Contract and notice',
    text: 'The minimum term is {months} months. After that, {days} days’ written notice is enough to end it.',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'How is the price calculated?',
        a: 'The price is per user, per month, and shown as “from”. The Essentiel plan starts at {essentiel}, Pro at {pro} and Complet at {complet}. Without a plan, work is billed at {onSite} an hour on site and {remote} an hour remote.',
      },
      {
        q: 'Is there a long-term contract?',
        a: 'The minimum term is {months} months. After that, {days} days’ written notice is enough to end it.',
      },
      {
        q: 'Do you come to my office?',
        a: 'Yes. I am based in Sainte-Marthe-sur-le-Lac and I travel across the North Shore and Laval. The free IT assessment is done on site. On-site work outside the plans is billed at {onSite} an hour.',
      },
      {
        q: 'What happens in the first month?',
        a: 'I start by assessing your systems at your office, then I fix first what exposes your office the most. Once your systems are stable, I take over day-to-day IT and you get a plain-language monthly report.',
      },
    ],
  },
  cta: {
    title: 'Not sure which plan fits?',
    text: 'Start with the free IT assessment. I come to your office, look at your setup and recommend the plan that matches your needs.',
  },
} as const;

// Page copy: /en/services, English. Same keys as content/fr/services.ts.
export const servicesPage = {
  title: 'Managed IT services | ATechSolutions',
  description: 'What I do, what a partner does and what I refer you to someone else for: managed IT services for North Shore offices.',
  h1: 'What I do, and what I hand to others',
  lead: 'I am a systems administrator. Here, plainly, is what I take care of, what a partner does for me and what I refer you to a specialist for.',
  columns: [
    {
      title: 'I handle it',
      intro: 'The work of a systems administrator, done by me.',
      items: [
        'Setup and configuration of computers, Microsoft 365 and the network.',
        'Maintenance and updates (patches) for computers and common applications.',
        'Monitoring of computers and the network, with alerts reviewed during business hours.',
        'Checked backups (from Pro): I verify that they run and I fix failures.',
        'Support for your staff, remote and on site.',
        'Written recommendations on what to fix or replace.',
      ],
    },
    {
      title: 'Through a partner',
      intro: 'Optional, with a specialist provider.',
      items: [
        '24/7 threat monitoring, available as an add-on and resold from an established security provider. The provider does the monitoring; I set it up and stay your point of contact.',
      ],
      linkLabel: 'See the add-on on the plans page',
    },
    {
      title: 'I refer you to',
      intro: 'What is not my trade.',
      items: [
        'Breach investigation: your insurer’s breach team or a security firm.',
        'Law 25 and legal questions go to your lawyer or privacy officer. I can tell them how your systems are set up.',
      ],
    },
  ],
  insurance: {
    title: 'Your insurer’s form',
    text: 'I explain the technical questions on your insurer’s form; you answer and sign.',
  },
  cta: {
    title: 'Not sure what you need?',
    text: 'Start with the free IT assessment: I come to your office, look at your IT and hand you a short written summary with my recommendations.',
  },
} as const;

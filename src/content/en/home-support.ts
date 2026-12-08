// Page copy: /en/home-support, English. French twin: content/fr/home-support.ts. Footer-only page.
export const homeSupportPage = {
  title: 'Home IT support | ATechSolutions',
  description: 'IT support for home users on the North Shore and in Laval: repairs, setup, Wi-Fi and backups, remote or at your home, no contract.',
  h1: 'Home IT support',
  lead: 'Tech problems at home? I help you remotely or at your door, in plain language, with no surprise bills.',
  helps: {
    title: 'What I can help with',
    items: [
      { title: 'Repairs and troubleshooting', text: 'A computer that freezes, crashes or will not turn on.' },
      { title: 'Slow computer tune-up', text: 'Speed up a machine that has slowed down.' },
      { title: 'New computer setup and data transfer', text: 'Move your files, apps and settings to the new device.' },
      { title: 'Wi-Fi and home network', text: 'Router setup and coverage problems.' },
      { title: 'Printers and peripherals', text: 'Printers, scanners and external drives working properly.' },
      { title: 'Windows 11 upgrade', text: 'A safe upgrade with your data preserved.' },
      { title: 'Smart home', text: 'Connected devices, mesh networks and a stable connection.' },
      { title: 'Data backup', text: 'Protect your photos and documents from loss.' },
    ],
  },
  pricing: {
    title: 'Simple, honest pricing',
    items: [
      'Quote on request.',
      'Remote or on site, the same rate.',
      'Billed in 15-minute increments.',
      'No contract, no monthly fees.',
      'On-site visits include a flat travel fee based on distance.',
      'Invoiced after the work is done.',
    ],
  },
  how: {
    title: 'How it works',
    steps: [
      { title: 'You call or write', text: 'Describe your problem. No technical knowledge needed.' },
      { title: 'I connect remotely or come to you', text: 'Most problems are fixed remotely.' },
      { title: 'I fix it and explain what happened', text: 'In plain language, no jargon.' },
      { title: 'You pay for the time spent', text: 'Nothing more.' },
    ],
  },
  cta: {
    title: 'Ready to get your tech working again?',
    text: 'Call or write and tell me what is not working. I will guide you to the fastest fix.',
    area: 'Service area: North Shore and Laval.',
    email: 'Write to',
  },
} as const;

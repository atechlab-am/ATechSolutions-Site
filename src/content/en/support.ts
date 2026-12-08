// Page copy: /en/support, English. French twin: content/fr/support.ts (same keys). Existing clients only: no sales form.
export const supportPage = {
  title: 'Client support | ATechSolutions',
  description: 'Support page for ATechSolutions clients: booking a remote support session and the urgent phone line.',
  h1: 'Client support',
  lead: 'This page is for current clients. Pick the fastest way to reach me.',
  book: {
    title: 'Book a support session',
    text: 'Pick a time that suits you: I connect to your computer remotely and we fix the problem together.',
    button: 'Book a session',
  },
  urgent: {
    title: 'Urgent phone line',
    text: 'Full outage, email down: call me directly.',
    button: 'Call',
  },
  notClient: {
    text: 'Not a client yet?',
    link: 'Book your IT assessment.',
  },
} as const;

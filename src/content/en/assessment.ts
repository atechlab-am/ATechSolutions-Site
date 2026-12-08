// Page copy: /en/it-assessment, English. Same keys as content/fr/assessment.ts.
// Markers like {days} are filled from src/data/plans.ts by AssessmentView.astro. The paid review prices live in `detailedReview` there.
export const assessmentPage = {
  title: 'Free IT assessment | ATechSolutions',
  description:
    'A free on-site IT assessment: 1 to 2 hours at your office, then a short written summary with my recommendations.',
  h1: 'Your free IT assessment',
  lead: 'I come to your office for 1 to 2 hours, look at your IT, then hand you a short written summary with my recommendations. No score, no compliance verdict.',
  offer: {
    title: 'The offer',
    text: 'The IT assessment is the starting point: it tells you plainly what I observed and what I recommend fixing first.',
    price: 'Price:',
    free: 'Free',
    duration: 'Duration:',
  },
  checks: {
    title: 'What I look at',
    intro: 'I go through the essentials of your IT, then write down what I saw.',
    items: [
      'Multi-factor authentication (MFA) on email and key accounts.',
      'Backups: what is backed up, where, and whether a restore has ever been tried.',
      'Workstation protection and updates.',
      'User accounts and admin rights.',
      'Office network, email and devices.',
      'Your questions of the moment, on any IT topic.',
    ],
  },
  deliverable: {
    title: 'What you receive',
    intro: 'A short written summary in plain language. It describes what I observed and what I recommend. It is not a security audit.',
  },
  paid: {
    title: 'Going further: the detailed IT review',
    text: 'If you want a more complete look at your IT, I offer a detailed IT review, which is paid. It is a review of your IT environment, not a security audit. The price depends on the number of users.',
    usersLabel: 'Number of users',
    priceLabel: 'Price',
    credit: 'If you sign a plan within {days} days, the price of the review is credited.',
  },
  form: {
    title: 'A question before you book? Write to me',
    intro: 'Fill in the form and I will reply personally. To book directly, use the “Book my IT assessment” button.',
    id: 'form',
  },
} as const;

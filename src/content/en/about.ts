// Page copy: /en/about, English. French twin: content/fr/about.ts (same keys).
// Bio drafted by Claude from confirmed facts only (facts.md, business.md): Anthony to approve.
export const aboutPage = {
  title: 'About Anthony Martins | ATechSolutions',
  description:
    'Anthony Martins, owner-operator in Sainte-Marthe-sur-le-Lac: managed IT for North Shore professional offices, from a technician who comes to you.',
  h1: 'About Anthony Martins',
  lead: 'I am the owner-operator of ATechSolutions. When you call, I answer, and when someone needs to come to your office, I do.',
  bio: {
    title: 'Who I am',
    paragraphs: [
      'My name is Anthony Martins. I live and work in Sainte-Marthe-sur-le-Lac, and I look after IT for professional offices of 5 to 50 staff on the North Shore and in Laval.',
      'I have {years} years of IT experience. My goal is simple: your office gets an IT department, without the hire.',
    ],
  },
  credentials: {
    title: 'Experience',
    years: 'Years of experience',
    pending: 'to confirm',
  },
  how: {
    title: 'How I work',
    intro: 'Three things stay the same whichever plan you choose.',
    items: [
      {
        title: 'Owner-operated',
        text: 'You talk to Anthony, not a call centre. The person who knows your office is the person who answers.',
      },
      {
        title: 'A plain-language monthly report',
        text: 'Every month you know what was done and what is still to do, without jargon.',
      },
      {
        title: 'On site when it matters',
        text: 'I come to your office for the IT assessment and whenever a visit really makes a difference.',
      },
    ],
  },
  area: {
    title: 'Service area',
    intro: 'I travel across the North Shore and Laval:',
    mapAlt: 'Map of the service area: Sainte-Marthe-sur-le-Lac (home base), Deux-Montagnes, Saint-Eustache, Saint-Joseph-du-Lac, Boisbriand, Mirabel and Laval',
    mapCaption: 'On-site service area: North Shore and Laval.',
  },
  cta: {
    title: 'Let’s start with an IT assessment',
    text: 'I come to your office, assess your situation and tell you plainly where you stand.',
  },
} as const;

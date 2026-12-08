// Page copy: /en/vendors, English. French twin: content/fr/vendors.ts. Footer-only page.
// Carried over from old-site/field-service.html. Removed on purpose: the old wider service area (banned wording, see business.md)
export const vendorsPage = {
  title: 'Field service for vendors | ATechSolutions',
  description:
    'On-site technician for hardware vendors, ITADs and warranty administrators: scoped work, on-call or scheduled, across the North Shore and Laval.',
  h1: 'Field service for vendors',
  lead: 'ATechSolutions takes scoped, ticket-based field work for hardware vendors, ITADs, warranty administrators and field service marketplaces.',
  coverage: {
    title: 'Coverage',
    text: 'Based in Sainte-Marthe-sur-le-Lac, I serve the North Shore and Laval.',
  },
  track: {
    title: 'Track record',
    text: '{years} years of hands-on IT and field experience: hardware diagnostics, networking and on-site troubleshooting.',
  },
  capabilities: {
    title: 'What I do',
    intro: 'Scoped technical work, executed to spec.',
    items: [
      { title: 'Server hardware', text: 'Parts swaps, component-level diagnostics and hands-on-glass troubleshooting for rack and tower servers.' },
      { title: 'Networking', text: 'Switch installs and swaps, access point deployment, cabling and connectivity troubleshooting.' },
      { title: 'POS hardware', text: 'Point-of-sale terminal installs, replacements and connectivity troubleshooting.' },
      { title: 'Desktop and laptop hardware', text: 'Hardware diagnostics, component replacement and imaging work for device fleets.' },
    ],
  },
  availability: {
    title: 'Availability',
    text: 'Available for on-call and scheduled dispatch tickets. Exact response windows are confirmed per contract. Rates are negotiated per contract.',
  },
  cta: {
    title: 'Vetting a subcontractor for on-site work?',
    text: 'Write to me to discuss coverage, availability and how I fit into your dispatch workflow.',
    button: 'Write to ATechSolutions',
  },
} as const;

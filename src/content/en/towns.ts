// Page copy: /en/area/<slug>, English twin of content/fr/towns.ts (same keys = TownPage ids in src/data/towns.ts).
// Drafted by Claude, to approve. Anthony gave no local detail beyond travel time: openings use only public geography
// and each page carries an HTML comment TODO: local detail. Each `opening` must be unique (check:context).
export const townShared = {
  sectorsTitle: 'The five kinds of offices I support here',
  sectorsIntro: 'I work with the same five kinds of professional offices across the North Shore and Laval. Pick yours to see how I approach it.',
  sectorLinkLabel: 'See the page',
  travelTitle: 'Travel and on-site visits',
  response: 'First response within 4 hours. On-site visit the next business day.',
  plansTitle: 'Plans',
  plansIntro: 'The same plans across my whole area, priced per user.',
  formTitle: 'Book your office’s IT assessment',
  areaNote: 'Other towns I serve',
} as const;

export const townPages = {
  'sainte-marthe-sur-le-lac': {
    title: 'Managed IT in Sainte-Marthe-sur-le-Lac | ATechSolutions',
    description: 'Managed IT for professional offices in Sainte-Marthe-sur-le-Lac, from a technician based in town.',
    h1: 'Managed IT services in Sainte-Marthe-sur-le-Lac',
    opening: 'ATechSolutions is based in Sainte-Marthe-sur-le-Lac, on the shore of the Lake of Two Mountains. Your office and my starting point are in the same town: when a workstation fails, nobody has to plan a long trip.',
    travel: 'I start from Sainte-Marthe-sur-le-Lac: for an office in town, allow {max} minutes of driving at most. This is the town where I can be on site the fastest.',
    form: 'I come to your office in Sainte-Marthe-sur-le-Lac. Fill in the form and I will answer you personally.',
  },
  'saint-eustache': {
    title: 'Managed IT in Saint-Eustache | ATechSolutions',
    description: 'Managed IT for professional offices in Saint-Eustache, from a technician who comes to you.',
    h1: 'Managed IT services in Saint-Eustache',
    opening: 'Saint-Eustache is the largest town in the Deux-Montagnes RCM: an old core along the Mille Îles River, then shops and offices spread along Route 148 and Autoroute 640. Professional offices are scattered over a wide area, and the technician is the one who travels.',
    travel: 'From Sainte-Marthe-sur-le-Lac, allow {min} to {max} minutes of driving to Saint-Eustache. I come to your office, so you never have to bring your devices in.',
    form: 'I come to your office in Saint-Eustache. Fill in the form and I will answer you personally.',
  },
  'deux-montagnes': {
    title: 'Managed IT in Deux-Montagnes | ATechSolutions',
    description: 'Managed IT for professional offices in Deux-Montagnes, from the technician next door.',
    h1: 'Managed IT services in Deux-Montagnes',
    opening: 'Deux-Montagnes shares a border with Sainte-Marthe-sur-le-Lac, on the same lake. It is one of the towns closest to my starting point, and a neighbour who knows the area beats a call centre at the other end of the line.',
    travel: 'Deux-Montagnes is {min} to {max} minutes by road from Sainte-Marthe-sur-le-Lac. For a problem that cannot wait, it is one of the shortest trips in my area.',
    form: 'I come to your office in Deux-Montagnes. Fill in the form and I will answer you personally.',
  },
  'saint-joseph-du-lac': {
    title: 'Managed IT in Saint-Joseph-du-Lac | ATechSolutions',
    description: 'Managed IT for professional offices in Saint-Joseph-du-Lac, from a technician who comes to you.',
    h1: 'Managed IT services in Saint-Joseph-du-Lac',
    opening: 'Saint-Joseph-du-Lac is best known for its orchards and farmland, between Sainte-Marthe-sur-le-Lac and Oka. When your office is not in a business park, nobody is next door to help: that is where a technician who travels makes the difference.',
    travel: 'From Sainte-Marthe-sur-le-Lac to Saint-Joseph-du-Lac, allow {min} to {max} minutes of driving. I come to you instead of asking you to come to me.',
    form: 'I come to your office in Saint-Joseph-du-Lac. Fill in the form and I will answer you personally.',
  },
  mirabel: {
    title: 'Managed IT in Mirabel | ATechSolutions',
    description: 'Managed IT for professional offices in Mirabel, from a technician who comes to you.',
    h1: 'Managed IT services in Mirabel',
    opening: 'Mirabel is one of the largest cities in Quebec by area, formed from several villages such as Saint-Augustin, Saint-Janvier and Sainte-Scholastique. It has not one town centre but several, and your office may be kilometres from the nearest IT provider.',
    travel: 'Depending on the part of Mirabel, allow {min} to {max} minutes of driving from Sainte-Marthe-sur-le-Lac. Give me your office address and I will confirm the real travel time.',
    form: 'I come to your office in Mirabel, whichever village it is in. Fill in the form and I will answer you personally.',
  },
  boisbriand: {
    title: 'Managed IT in Boisbriand | ATechSolutions',
    description: 'Managed IT for professional offices in Boisbriand, from a technician who comes to you.',
    h1: 'Managed IT services in Boisbriand',
    opening: 'Boisbriand is served by Autoroute 640 and sits a few minutes from Autoroute 15, which puts it within easy driving distance of my starting point. One technician, one contact: when you call, I am the one who answers.',
    travel: 'Allow {min} to {max} minutes of driving from Sainte-Marthe-sur-le-Lac to Boisbriand. I travel to your address.',
    form: 'I come to your office in Boisbriand. Fill in the form and I will answer you personally.',
  },
  laval: {
    title: 'Managed IT in Laval | ATechSolutions',
    description: 'Managed IT for professional offices in Laval, from a technician who travels in from the North Shore.',
    h1: 'Managed IT services in Laval',
    opening: 'Laval is the third-largest city in Quebec and the farthest from my area. I do not pretend to be next door: I come by appointment, with the same availability as on the North Shore.',
    travel: 'Laval is the farthest town from Sainte-Marthe-sur-le-Lac that I serve: allow {min} to {max} minutes of driving, depending on the district and traffic. I confirm the real time when you book.',
    form: 'I come to your office in Laval. Fill in the form and I will answer you personally.',
  },
} as const;

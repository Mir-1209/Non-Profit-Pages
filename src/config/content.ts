/**
 * Long-form content from GCL's institutional profile, kept in one place so it
 * can be edited without touching page layouts.
 */

/** Misconceptions GCL corrects — used as struck-through headlines across the site. */
export const corrections = {
  money: { wrong: 'math', right: 'a behavior' },
  access: { wrong: 'where you live', right: 'nothing' },
  youth: { wrong: 'beneficiaries', right: 'leaders' },
  curriculum: { wrong: 'one model for everyone', right: 'adapted to every culture' },
};

export const principles = [
  { t: 'Accessible.', d: 'No fees, no entry requirements, and outreach beyond the major cities.' },
  { t: 'Culturally grounded.', d: 'Money means different things in different places. Teaching starts there.' },
  { t: 'Youth-led.', d: 'Young people lead as researchers, educators and organizers, not only as students.' },
];

/** What shapes a financial decision besides knowledge. */
export const influences = ['Cognitive biases', 'Logical fallacies', 'Cultural expectations', 'Social pressures', 'Individual experience'];

/** Barriers the mission removes. */
export const barriers = [
  { word: 'Geography', note: 'Remote and rural regions without specialized instruction.' },
  { word: 'Background', note: 'Circumstances a young person did not choose.' },
  { word: 'Fees', note: 'Costs that keep families out.' },
  { word: 'Infrastructure', note: 'Schools without economics teachers or resources.' },
];

export const researchAreas = [
  { code: 'R-01', t: 'Cognitive biases', d: 'How bias distorts the perception of risk and opportunity.' },
  { code: 'R-02', t: 'Logical fallacies', d: 'Flawed reasoning behind poor financial decisions.' },
  { code: 'R-03', t: 'Cultural differences', d: 'Saving, spending and borrowing norms across cultures.' },
  { code: 'R-04', t: 'Family & social pressure', d: 'How expectations of others shape money decisions.' },
  { code: 'R-05', t: 'Knowledge vs. behavior', d: 'Why knowing the right answer rarely changes the action.' },
  { code: 'R-06', t: 'Limits of standard curricula', d: 'Where one-size-fits-all financial education fails.' },
];

export const pillars = [
  { href: '/research', t: 'Behavioral finance research', d: 'Why people make financial decisions — not just what they know.' },
  { href: '/about#education', t: 'Free financial education', d: '2,400+ young people across 14+ countries.' },
  { href: '/olympiad', t: "Tajikistan's first Economics Olympiad", d: 'A national academic platform that did not exist before.' },
  { href: '/about#reach', t: 'Remote & underserved communities', d: 'Education taken beyond major urban centers.' },
  { href: '/chapters', t: 'International chapter network', d: 'Locally relevant, youth-led initiatives under one mission.' },
];

export const differentiators = [
  ['Research', 'Studies why people make financial decisions, not simply what they know about finance.'],
  ['Curriculum', 'Adapts financial education to different cultural understandings of money.'],
  ['Academic development', "Creates educational opportunities that were previously unavailable, including Tajikistan's first Economics Olympiad."],
  ['Accessibility', 'Delivers free education, including in geographically isolated communities.'],
  ['Scale', 'Has educated more than 2,400 young people internationally.'],
  ['Leadership', 'Gives young people responsibility for research, education, technology, operations and institutional development.'],
  ['Legacy', 'Seeks to establish enduring educational opportunities rather than isolated events.'],
] as const;

/** What young people do inside the chapter network. */
export const youthRoles = [
  'Teaching and community outreach',
  'Behavioral finance research',
  'Curriculum design and adaptation',
  'Project management',
  'International collaboration',
  'Local nonprofit leadership',
  'New academic initiatives',
];

export const team = [
  { name: 'Mirzo Abdulloev', role: 'Founder', initials: 'MA', bio: "Set GCL's institutional vision. Leads the mission to widen access to financial and economic education." },
  { name: 'Madina Ghulomova', role: 'Chief Technology Officer', initials: 'MG', bio: "Leads technology and the digital infrastructure behind GCL's programs." },
  { name: 'Shabnam Jumaeva', role: 'Chief Operating Officer', initials: 'SJ', bio: 'Runs operations, coordination and the delivery of institutional initiatives.' },
  { name: 'Abdulmusavvir', role: 'Head of Curriculum', initials: 'A', bio: "Owns the curriculum and every teaching resource built from it." },
  { name: 'Nasima', role: 'Chapter Director', initials: 'N', bio: 'Coordinates the chapters and grows the international network.' },
];

/**
 * Institutional relationships. `kind` must stay accurate: only a documented
 * partnership is a "partner"; everything else is engagement or interaction.
 */
export const relationships = [
  { name: 'Peshraft', detail: 'British-Tajik charitable organization', kind: 'partner' as const },
  { name: 'UNICEF', detail: "United Nations Children's Fund", kind: 'engagement' as const },
  { name: 'IFC', detail: 'International Finance Corporation, World Bank Group', kind: 'engagement' as const },
  { name: 'Freedom Bank', detail: 'Financial sector', kind: 'engagement' as const },
  { name: 'IEO', detail: 'International Economics Olympiad', kind: 'engagement' as const },
];

export const priorities = [
  'Expand free financial education into more remote and underserved regions.',
  'Establish or support economics olympiads in countries with limited academic opportunities in economics and finance.',
  'Advance research into cognitive biases, logical fallacies, cultural differences and financial behavior.',
  'Develop culturally responsive financial literacy curricula.',
  'Strengthen the international chapter network and youth leadership opportunities.',
  'Expand collaboration with educational, charitable and development institutions.',
  'Establish sustainable educational initiatives that benefit future generations.',
];

export const achievements = [
  'Free financial education for 2,400+ young people',
  'Reach across 14+ countries',
  "Organized Tajikistan's first Economics Olympiad",
  'Research into the behavioral and cultural dimensions of financial literacy',
  'Built an international, youth-led chapter network',
  'Extended free education to remote and underserved regions',
];

export const chapterSteps = [
  { t: 'Register', d: 'Tell us who you are and where. We connect you with the chapter team.' },
  { t: 'Organize', d: 'Plan a first event with GCL materials and support.' },
  { t: 'Host', d: 'Run it with at least ten verified attendees.' },
  { t: 'Launch', d: 'The chapter is recognized and joins the network. You become its Chapter Founder.' },
];

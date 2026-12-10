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
  { t: 'Financial education must be accessible.', d: 'No fees, no entry requirements, and outreach that goes beyond major cities.' },
  { t: 'Financial education must reflect the realities of the communities it serves.', d: 'Money means different things in different cultures. Teaching has to start from there.' },
  { t: 'Young people must have opportunities to lead educational and societal change.', d: 'Not only as students, but as researchers, educators and organizers.' },
];

/** What shapes a financial decision besides knowledge. */
export const influences = ['Cognitive biases', 'Logical fallacies', 'Cultural expectations', 'Social pressures', 'Individual experience'];

/** Barriers the mission removes. */
export const barriers = [
  { word: 'Geography', note: 'Remote and rural regions far from specialized instruction' },
  { word: 'Background', note: 'Socioeconomic circumstances a young person did not choose' },
  { word: 'Fees', note: 'Participation costs that keep families out' },
  { word: 'Infrastructure', note: 'Places without schools, teachers or resources for economics' },
];

export const researchAreas = [
  { code: 'R-01', t: 'Cognitive biases', d: 'How biases shape perceptions of financial risk and opportunity.' },
  { code: 'R-02', t: 'Logical fallacies', d: 'The flawed reasoning that leads to poor financial decisions.' },
  { code: 'R-03', t: 'Cultural differences', d: 'Attitudes toward saving, spending, borrowing and money management across cultures.' },
  { code: 'R-04', t: 'Social & family expectations', d: 'How the people around us influence what we do with money.' },
  { code: 'R-05', t: 'Knowledge vs. behavior', d: 'Why knowing what to do so often fails to change what we actually do.' },
  { code: 'R-06', t: 'Limits of standard curricula', d: 'Where one-size-fits-all financial education breaks down across diverse populations.' },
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
  'Financial literacy education and community outreach',
  'Behavioral finance research',
  'Curriculum development and cultural adaptation',
  'Educational project management',
  'International collaboration',
  'Local nonprofit leadership',
  'New academic initiatives',
];

export const team = [
  { name: 'Mirzo Abdulloev', role: 'Founder', initials: 'MA', bio: "Established the organization's institutional vision and leads its overarching mission of expanding access to financial and economic education." },
  { name: 'Madina Ghulomova', role: 'Chief Technology Officer', initials: 'MG', bio: "Leads GCL's technological direction and the digital infrastructure behind its educational and institutional work." },
  { name: 'Shabnam Jumaeva', role: 'Chief Operating Officer', initials: 'SJ', bio: 'Runs organizational operations and internal coordination, and implements institutional initiatives.' },
  { name: 'Abdulmusavvir', role: 'Head of Curriculum', initials: 'A', bio: "Develops the curriculum and instructional content, and builds GCL's educational philosophy into every learning resource." },
  { name: 'Nasima', role: 'Chapter Director', initials: 'N', bio: 'Coordinates chapters, develops the international network and supports locally led initiatives.' },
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
  { t: 'Register', d: 'Tell us who you are and where you are. We connect you with the chapter team.' },
  { t: 'Organize', d: 'Plan your first financial literacy event with GCL materials and support.' },
  { t: 'Host', d: 'Run it with at least ten verified attendees.' },
  { t: 'Go live', d: 'Your chapter is officially recognized and joins the network. You become its Chapter Founder.' },
];

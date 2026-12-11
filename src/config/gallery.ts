/**
 * Every photo in src/assets/gallery/ is loaded automatically — to add photos
 * to the site, drop .jpg / .jpeg / .png / .webp files into that folder.
 * (Best results: about 1600px on the long side, under ~400 KB each.)
 *
 * Optional: give a photo a caption and description below, keyed by its file
 * name. Photos without an entry still appear, with a default caption.
 */
const captions: Record<string, { caption: string; alt: string }> = {
  'whiteboard-lesson.webp': { caption: 'At the whiteboard', alt: 'A GCL educator writing on a whiteboard while students take notes at a long table' },
  'boys-class.webp': { caption: 'Questions from the front row', alt: 'A GCL educator talking with a class of schoolboys in uniform, portraits of scholars on the wall' },
  'strategy-table.webp': { caption: 'Planning session', alt: 'Young GCL members around a table with laptops, one of them making a point' },
  'roundtable.webp': { caption: 'Every voice at the table', alt: 'GCL team members around a table while one of them explains an idea' },
  'mentoring.webp': { caption: 'A conversation, not a lecture', alt: 'A GCL mentor talking with three students seated on wooden benches' },
  'team-meeting.webp': { caption: 'Team meeting', alt: 'Young GCL members around a meeting table with laptops and notebooks' },
  'presentation.webp': { caption: 'Presenting a project', alt: 'Two GCL members beside a laptop showing a presentation slide' },
  'small-group.webp': { caption: 'Small-group work', alt: 'Four young women laughing and working on paper together at a round table' },
  'uniform-lesson.webp': { caption: 'Desk by desk', alt: 'A GCL educator in a grey blazer talks with students in school uniform as they write in their workbooks' },
  'young-learners.webp': { caption: 'Starting young', alt: 'Young primary-school students listening to a GCL educator' },
  'secondary-class.webp': { caption: 'Every desk taken', alt: 'A young GCL educator teaching a full secondary-school classroom' },
  'international-session.webp': { caption: 'An international session', alt: 'A GCL educator presents to a table of students, with Kazakh and Tajik flags on the table' },
  'team-workroom.webp': { caption: 'Where lessons are made', alt: 'Young GCL team members working on laptops and notebooks around a table' },
  'speaker.webp': { caption: 'Teaching the types of income', alt: 'A GCL educator presenting the types of income to a classroom' },
  'school-kids-3.webp': { caption: 'Secondary school session', alt: 'Secondary school students working through GCL materials' },
  'selfie.webp': { caption: 'The team after an event', alt: 'GCL volunteers taking a group selfie' },
  'school-panorama-1.webp': { caption: 'A full classroom', alt: 'A classroom full of students during a GCL session' },
  'trio.webp': { caption: 'Volunteers after class', alt: 'Three GCL volunteers smiling' },
  'room-wide.webp': { caption: 'Workshop in progress', alt: 'Students seated at long tables during a GCL session' },
  'school-kids-1.webp': { caption: 'First lessons on money', alt: 'Students in a classroom during a GCL lesson' },
  'laptop-student.webp': { caption: 'Learning online', alt: 'A student following a GCL session on a laptop' },
  'session-wide.webp': { caption: 'At the front of the room', alt: 'A GCL educator presenting at the front of a full room' },
  'school-kids-2.webp': { caption: 'Classroom outreach', alt: 'Students in school uniform during a GCL session' },
  'classroom-back.webp': { caption: 'From the back row', alt: 'A GCL session seen from the back of the room' },
  'school-panorama-2.webp': { caption: 'Every seat taken', alt: 'A classroom full of students' },
};

/** Captioned photos appear first, in the order listed above; new uploads follow. */
const order = Object.keys(captions);

const files = import.meta.glob<string>('../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

export type Photo = { src: string; file: string; caption: string; alt: string };

export const photos: Photo[] = Object.entries(files)
  .map(([path, src]) => {
    const file = path.split('/').pop() ?? path;
    const meta = captions[file];
    return { src, file, caption: meta?.caption ?? 'GCL in action', alt: meta?.alt ?? 'A Global Capital League session' };
  })
  .sort((a, b) => {
    const ia = order.indexOf(a.file);
    const ib = order.indexOf(b.file);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib) || a.file.localeCompare(b.file);
  });

/** A photo by file name, falling back to the first photo so pages never break. */
export function photo(file: string): Photo {
  return photos.find((p) => p.file === file) ?? photos[0];
}

/**
 * Photo stories for the home page — what is happening in each picture.
 * Edit freely; keep each line to something a visitor can see in the photo.
 */
export const stories: { file: string; kicker: string; title: string; text: string }[] = [
  { file: 'uniform-lesson.webp', kicker: 'In class', title: 'Desk by desk', text: 'Our educators leave the board and walk the rows. Every student works through the exercise, and every question gets an answer.' },
  { file: 'young-learners.webp', kicker: 'Primary school', title: 'Starting young', text: 'Money habits form early, so some of our learners are still in primary school. They start with the basics.' },
  { file: 'secondary-class.webp', kicker: 'Secondary school', title: 'Every desk taken', text: 'A full class, taught by someone only a few years older than the students. That closeness is the point: peers listen to peers.' },
  { file: 'international-session.webp', kicker: 'Across borders', title: 'One room, two flags', text: 'Kazakh and Tajik flags on the same table. The lessons travel between countries, and we adapt them to each one.' },
  { file: 'whiteboard-lesson.webp', kicker: 'Workshop', title: 'At the whiteboard', text: 'Notebooks open, ideas on the board. Small workshops let every student try the problem themselves.' },
  { file: 'boys-class.webp', kicker: 'In class', title: 'Questions from the front row', text: 'Scholars on the wall, a full class at the desks, and an educator talking with the room rather than at it.' },
  { file: 'roundtable.webp', kicker: 'Team meeting', title: 'Every voice at the table', text: 'Plans are argued out around one table, and everyone in the room gets a say.' },
  { file: 'mentoring.webp', kicker: 'Mentoring', title: 'A conversation, not a lecture', text: 'Small groups make it easier to ask the questions nobody raises in front of a full class.' },
  { file: 'team-workroom.webp', kicker: 'Behind the scenes', title: 'Where lessons are made', text: 'Laptops, notebooks, sticky notes. Young people write the curriculum, plan the sessions and run the organization.' },
  { file: 'speaker.webp', kicker: 'Workshop', title: 'Income, explained', text: 'A workshop on the types of income. Ideas stick once students can test them against their own lives.' },
  { file: 'selfie.webp', kicker: 'After the event', title: 'The volunteers', text: 'GCL runs on volunteers. They are how free lessons reach places other programs skip.' },
];

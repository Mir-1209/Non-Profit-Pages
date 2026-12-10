/**
 * Every photo in src/assets/gallery/ is loaded automatically — to add photos
 * to the site, drop .jpg / .jpeg / .png / .webp files into that folder.
 * (Best results: about 1600px on the long side, under ~400 KB each.)
 *
 * Optional: give a photo a caption and description below, keyed by its file
 * name. Photos without an entry still appear, with a default caption.
 */
const captions: Record<string, { caption: string; alt: string }> = {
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

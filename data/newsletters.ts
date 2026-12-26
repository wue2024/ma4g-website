// The newsletters, newest first. The text of each one is in data/newsletters/.
// To add one, see "Post a newsletter" in the README.

export type Newsletter = {
  // Names the text file, and is the end of the page address.
  slug: string;
  title: string;
  // Shown in the list on the Newsletter page. A file in public/images/newsletter.
  image?: string;
};

export const newsletters: Newsletter[] = [
  { slug: "december-2026", title: "MA4G December 2026 Newsletter", image: "december-2026-1.webp" },
  { slug: "june-2026", title: "MA4G June Newsletter", image: "june-2026-1.webp" },
  // Photo of an Enigma machine by Nicoleon, CC0: https://commons.wikimedia.org/wiki/File:Enigma_de_1942.jpg
  { slug: "april-2026", title: "April 2026 Newsletter", image: "april-2026-cover.webp" },
  { slug: "march-2026", title: "March 2026 Newsletter", image: "march-2026-1.webp" },
  { slug: "february-2026", title: "February 2026 Newsletter", image: "february-2026-1.webp" },
  { slug: "january-2026", title: "January 2026 Newsletter", image: "january-2026-1.webp" },
  { slug: "december-2025", title: "December 2025 Newsletter", image: "december-2025-1.webp" },
];

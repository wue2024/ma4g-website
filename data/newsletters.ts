import list from "./newsletters.json";

// The newsletters, newest first. The list is in newsletters.json, because the
// private posting page adds to it. The text of each one is in data/newsletters/.

export type Newsletter = {
  // Names the text file, and is the end of the page address.
  slug: string;
  title: string;
  // Shown in the list on the Newsletter page. A file in public/images/newsletter.
  image?: string;
  // Where the picture came from. Not shown on the site.
  imageCredit?: string;
};

export const newsletters: Newsletter[] = list;

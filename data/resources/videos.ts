// The Competition Video Blogs page.

export type Video = {
  title: string;
  // The code at the end of the YouTube link: youtube.com/watch?v=THIS_PART
  youtubeId: string;
};

// The first video is shown largest.
export const videos: Video[] = [
  { title: "Math Prize for Girls 2019", youtubeId: "LJj1y02XvDc" },
  { title: "National MATHCOUNTS 2018", youtubeId: "MdEIYksIBKw" },
  { title: "Harvard-MIT Mathematics Tournament (HMMT)", youtubeId: "EL8gxH_Weww" },
];

// Photos go in public/images/resources/competitions.
export type CompetitionPhoto = { file: string; caption: string; alt: string };

export const photos: CompetitionPhoto[] = [
  {
    file: "math-prize-for-girls-2019.jpg",
    caption: "Math Prize for Girls at MIT, 2019",
    alt: "Two students on the lawn in front of MIT's Great Dome",
  },
  {
    file: "mathcounts-2018.jpg",
    caption: "National MATHCOUNTS in Washington, DC, 2018",
    alt: "A team in formal clothes on stage at the MATHCOUNTS banquet",
  },
  {
    file: "girls-in-math-at-yale.jpg",
    caption: "Girls in Math at Yale",
    alt: "Four students wearing medals, one holding a trophy",
  },
  {
    file: "ai4all-2019.jpg",
    caption: "AI4ALL at Stanford University, 2019",
    alt: "A group of students standing together indoors",
  },
  {
    file: "arml-2019.jpg",
    caption: "Connecticut ARML team at Penn State, 2019",
    alt: "Teammates smiling for a group selfie",
  },
  {
    file: "hmmt-2020.jpg",
    caption: "HMMT, 2020",
    alt: "Five students in front of an HMMT backdrop",
  },
];

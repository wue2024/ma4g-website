// The competition calendar on the Additional Resources page, in date order.
// Check every date on the competition's own website before adding it.

export type Competition = {
  date: string;
  name: string;
  url: string;
  who: string;
};

export const calendarYear = 2027;

export const competitions: Competition[] = [
  {
    date: "January 21 to 27",
    name: "AMC 8",
    url: "https://maa.org/amcreg/",
    who: "Grade 8 and below",
  },
  {
    date: "February 1 to 28",
    name: "MATHCOUNTS chapter competitions",
    url: "https://www.mathcounts.org/programs/competition-rules-faq",
    who: "Grades 6 to 8",
  },
  {
    date: "February 5 or 6",
    name: "AIME",
    url: "https://maa.org/amcreg/",
    who: "By invitation, from AMC 10 and 12 scores",
  },
  {
    date: "February 13",
    name: "HMMT February",
    url: "https://www.hmmt.org/",
    who: "High school teams",
  },
  {
    date: "March 1 to 31",
    name: "MATHCOUNTS state competitions",
    url: "https://www.mathcounts.org/programs/competition-rules-faq",
    who: "Qualifiers from chapter competitions",
  },
  {
    date: "March 20 and 21",
    name: "USAMO and USAJMO",
    url: "https://maa.org/amcreg/",
    who: "By invitation, from AMC and AIME scores",
  },
  {
    date: "April 11 to 17",
    name: "European Girls' Mathematical Olympiad",
    url: "https://www.egmo.org/egmos/egmo16/",
    who: "National teams, in Croatia",
  },
  {
    date: "May 9 and 10",
    name: "MATHCOUNTS National Competition",
    url: "https://www.mathcounts.org/programs/competition-rules-faq",
    who: "Qualifiers from state competitions",
  },
  {
    date: "July 16 to 26",
    name: "International Mathematical Olympiad",
    url: "https://www.imo-official.org/",
    who: "National teams, in Hungary",
  },
];

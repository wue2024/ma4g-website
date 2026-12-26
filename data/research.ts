// The numbers and studies on the Why MA4G? page.
// Check these once a year. Only add a number you have found in the source you link to.

type Source = {
  name: string;
  year: number;
  url: string;
};

export type Stat = {
  value: string;
  text: string;
  source: Source;
};

// A line graph of girls' and boys' scores.
export type ScoreChart = {
  title: string;
  points: { year: number; girls: number; boys: number }[];
  note?: string; // appears under the graph
};

// Shows who was ahead at each point. Use a minus sign when girls were ahead.
export type GapChartData = {
  title: string;
  points: { label: string; boysAhead: number }[];
  note?: string; // appears under the graph
};

// A graph made by someone else, shown as a picture.
// Only use graphs that are free to share: U.S. government or Creative Commons.
export type GraphImage = {
  file: string; // in public/images/why-ma4g
  width: number;
  height: number;
  alt: string; // describes the graph for people who can't see it
  caption: string;
  source: Source;
  license?: { name: string; url: string };
};

export type Study = {
  title: string;
  text: string;
  source: Source;
  // Graphs are optional.
  scoreCharts?: ScoreChart[];
  gapChart?: GapChartData;
};

export const stats: Stat[] = [
  {
    value: "22%",
    text: "of AI professionals worldwide are women",
    source: {
      name: "Interface",
      year: 2024,
      url: "https://www.interface-eu.org/publications/ai-gender-gap",
    },
  },
  {
    value: "22%",
    text: "of U.S. bachelor's degrees in computer and information sciences went to women in 2021",
    source: {
      name: "National Science Board",
      year: 2024,
      url: "https://ncses.nsf.gov/pubs/nsb20243/talent-u-s-and-global-stem-education-and-labor-force",
    },
  },
  {
    value: "24%",
    text: "of U.S. bachelor's degrees in engineering went to women in 2021",
    source: {
      name: "National Science Board",
      year: 2024,
      url: "https://ncses.nsf.gov/pubs/nsb20243/talent-u-s-and-global-stem-education-and-labor-force",
    },
  },
];

export const graphImages: GraphImage[] = [
  {
    file: "women-in-stem-jobs.jpg",
    width: 1000,
    height: 654,
    alt: "Line graph of the percentage of women in STEM jobs from 1970 to 2019. Social scientists, mathematical workers, and life and physical scientists rose to between 45% and 64%. Computer workers peaked in 1990 at about a third, then fell to about a quarter. Engineers rose from about 3% to 15%.",
    caption: "Women's share of computer jobs has fallen since 1990.",
    source: {
      name: "U.S. Census Bureau",
      year: 2021,
      url: "https://www.census.gov/library/stories/2021/01/women-making-gains-in-stem-occupations-but-still-underrepresented.html",
    },
  },
  {
    file: "women-in-ai-by-seniority.jpg",
    width: 1201,
    height: 841,
    alt: "Bar graph of the share of AI professionals who are women at each job level: entry 29.6%, junior 23.4%, associate 23.2%, manager 22.9%, director 20.7%, executive 18.8%, senior executive 13.8%.",
    caption: "In AI, women hold a smaller share of the jobs at each higher level.",
    source: {
      name: "Siddhi Pal, Ruggero Marino Lazzaroni and Paula Mendoza, Interface",
      year: 2024,
      url: "https://www.interface-eu.org/publications/ai-gender-gap",
    },
    license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
];

export const studies: Study[] = [
  {
    title: "The gap appears after school starts",
    text: "A study of more than 2.6 million children in France found that girls and boys had very similar math scores when they started first grade. After four months of school, boys were slightly ahead. After a year, the gap was about four times larger.",
    source: {
      name: "Nature",
      year: 2025,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618463",
    },
    // Table 1, Maths, 2018 (T1, T2 and T3)
    gapChart: {
      title: "Who was ahead in math",
      points: [
        { label: "Start of first grade", boysAhead: -0.02 },
        { label: "After four months", boysAhead: 0.05 },
        { label: "After one year", boysAhead: 0.22 },
      ],
      note: "Measured in standard deviations, for children who started first grade in 2018.",
    },
  },
  {
    title: "The gap is back in U.S. middle schools",
    text: "On the 2023 TIMSS, an international math and science test, U.S. boys scored higher than girls in math in both fourth and eighth grade. It was the first gender gap in eighth grade math since 2003.",
    source: {
      name: "National Center for Education Statistics",
      year: 2024,
      url: "https://ies.ed.gov/learn/press-release/mathematics-scores-u-s-fourth-and-eighth-graders-decline-international-mathematics-and-science",
    },
    // Tables M7a-US and M7b-US: https://nces.ed.gov/timss/results23/index.asp#/math/achievement
    scoreCharts: [
      {
        title: "Fourth grade math scores",
        points: [
          { year: 1995, girls: 516, boys: 520 },
          { year: 2003, girls: 514, boys: 522 },
          { year: 2007, girls: 526, boys: 532 },
          { year: 2011, girls: 536, boys: 545 },
          { year: 2015, girls: 536, boys: 543 },
          { year: 2019, girls: 529, boys: 540 },
          { year: 2023, girls: 508, boys: 526 },
        ],
        note: "Average U.S. scores on a scale of 0 to 1,000.",
      },
      {
        title: "Eighth grade math scores",
        points: [
          { year: 1995, girls: 490, boys: 495 },
          { year: 1999, girls: 498, boys: 505 },
          { year: 2003, girls: 502, boys: 507 },
          { year: 2007, girls: 507, boys: 510 },
          { year: 2011, girls: 508, boys: 511 },
          { year: 2015, girls: 517, boys: 519 },
          { year: 2019, girls: 517, boys: 514 },
          { year: 2023, girls: 481, boys: 495 },
        ],
        note: "The differences in 1995 and from 2007 to 2019 were not statistically significant. The U.S. fell short of the test's participation guidelines in 2023.",
      },
    ],
  },
];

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

export type Study = {
  title: string;
  text: string;
  source: Source;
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

export const studies: Study[] = [
  {
    title: "The gap appears after school starts",
    text: "A study of more than 2.6 million children in France found that girls and boys had very similar math scores when they started first grade. After four months of school, boys were slightly ahead. After a year, the gap was about four times larger.",
    source: {
      name: "Nature",
      year: 2025,
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7618463",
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
  },
];

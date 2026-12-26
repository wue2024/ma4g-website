// The Inspirational Quotes page.
// Only add a quote you have found in a real source, copied word for word,
// and link to it. Quote websites often get them wrong.

export type Quote = {
  text: string;
  name: string;
  about: string;
  source: { name: string; url: string };
};

export const quotes: Quote[] = [
  {
    text: "The beauty of mathematics only shows itself to more patient followers.",
    name: "Maryam Mirzakhani",
    about: "Stanford math professor and the first woman to win the Fields Medal",
    source: {
      name: "Clay Mathematics Institute, 2008",
      url: "https://www.claymath.org/library/annual_report/ar2008/08Interview.pdf",
    },
  },
  {
    text: "If you have a face, you have a place in the conversation about AI.",
    name: "Joy Buolamwini",
    about: "Computer scientist and founder of the Algorithmic Justice League",
    source: {
      name: "NPR, 2023",
      url: "https://www.npr.org/2023/11/28/1215529902/unmasking-ai-facial-recognition-technology-joy-buolamwini",
    },
  },
  {
    text: "Girls are capable of doing everything men are capable of doing. Sometimes they have more imagination than men.",
    name: "Katherine Johnson",
    about: "NASA mathematician",
    source: {
      name: "2011 interview, quoted by IFLScience",
      url: "https://www.iflscience.com/the-unbelievable-life-of-the-forgotten-genius-who-turned-americans-space-dreams-into-reality-37562",
    },
  },
  {
    text: "What you really need to do is show students how imperfect people can be and still succeed.",
    name: "Karen Uhlenbeck",
    about: "Mathematician and the first woman to win the Abel Prize",
    source: {
      name: "Princeton University, 2019",
      url: "https://www.princeton.edu/news/2019/03/19/uhlenbeck-receives-abel-prize-geometric-analysis",
    },
  },
  {
    text: "I always smile when I hear that women cannot excel in mathematics.",
    name: "Evelyn Boyd Granville",
    about: "Mathematician and University of Texas at Tyler professor",
    source: {
      name: "Nature, 2023",
      url: "https://www.nature.com/articles/d41586-023-02556-y",
    },
  },
  {
    text: "The Analytical Engine weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves.",
    name: "Ada Lovelace",
    about: "Mathematician, on the first design for a general-purpose computer",
    source: {
      name: "Notes on the Analytical Engine, 1843",
      url: "https://www.fourmilab.ch/babbage/sketch.html",
    },
  },
  {
    text: "We need all hands on deck. And that means clearing hurdles for women and girls as they navigate careers in science, technology, engineering and math.",
    name: "Michelle Obama",
    about: "Lawyer, writer and former First Lady",
    source: {
      name: "White House remarks, 2011",
      url: "https://obamawhitehouse.archives.gov/the-press-office/2011/09/26/remarks-first-lady-national-science-foundation-family-friendly-policy-ro",
    },
  },
  {
    text: "When we invest in women, we invest in the people who invest in everyone else.",
    name: "Melinda French Gates",
    about: "Philanthropist",
    source: {
      name: "Fortune, 2014",
      url: "https://fortune.com/2014/10/24/melinda-gates-women/",
    },
  },
];

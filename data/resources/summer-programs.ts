import type { ResourceGroup } from "@/components/resource-card/ResourceGroups";

// The Summer Programs page. Each winter, open every link, check that the
// program is still running, and update its dates.
export const summerPrograms: ResourceGroup[] = [
  {
    title: "Middle School",
    items: [
      {
        name: "Wolfram Middle School Summer Camp",
        url: "https://education.wolfram.com/middle-school-camp/",
        details: ["Middle school girls", "Online", "July 25 to 30, 2027"],
        text: "An intensive one-week program to build programming and problem-solving skills.",
      },
      {
        name: "MathPath",
        url: "https://www.mathpath.org/",
        details: ["Ages 11 to 14", "Residential, four weeks", "2027 dates to be announced"],
        text: "One of the few summer camps just for middle school math students.",
      },
    ],
  },
  {
    title: "Middle and High School",
    items: [
      {
        name: "Johns Hopkins Center for Talented Youth (CTY)",
        url: "https://cty.jhu.edu/cty-experience/courses",
        details: ["Grades vary by course", "Online or in person", "Summer 2027 enrollment is open"],
        text: "Courses in math, computer science, robotics and more, including competition math.",
      },
      {
        name: "AwesomeMath",
        url: "https://www.awesomemath.org/summer-program/",
        details: ["Middle and high school", "Online, three weeks", "2027 applications are open"],
        text: "Algebra, number theory, geometry and combinatorics, with a focus on competitions such as the AMC 10 and 12, AIME and USAMO.",
      },
    ],
  },
  {
    title: "High School",
    items: [
      {
        name: "Wolfram High School Summer Research Program",
        url: "https://education.wolfram.com/summer-research-high-school/",
        details: ["High school", "Bentley University, near Boston", "June 28 to July 17, 2027"],
        text: "Students research a problem of their own with a mentor and write a computational essay.",
      },
      {
        name: "PROMYS",
        url: "https://promys.org/programs/promys/for-students/",
        details: ["Ages 14 to 18", "Boston University", "June 27 to August 7, 2027"],
        text: "Six weeks of number theory lectures and challenging problem sets.",
      },
      {
        name: "Stanford University Mathematics Camp (SUMaC)",
        url: "https://sumac.spcs.stanford.edu/",
        details: [
          "Rising juniors and seniors",
          "Stanford or online",
          "On campus June 20 to July 16, 2027",
        ],
        text: "Lectures, guided research and group problem solving in abstract algebra and number theory, or algebraic topology.",
      },
      {
        name: "Ross Mathematics Program",
        url: "https://rossprogram.org/",
        details: ["High school", "Residential, six weeks", "2027 dates to be announced"],
        text: "Daily lectures, seminars and rigorous problem sets, starting with number theory.",
      },
      {
        name: "Canada/USA Mathcamp",
        url: "https://www.mathcamp.org/",
        details: ["Ages 13 to 18", "Residential, five weeks", "June 27 to August 1, 2027"],
        text: "Students choose their own classes and activities. Many topics are at the undergraduate or graduate level.",
      },
      {
        name: "MathILy",
        url: "https://www.mathily.org/",
        details: ["High school", "Residential, five weeks", "June 27 to July 31, 2027"],
        text: "Five weeks of advanced math, taught with a sense of humor.",
      },
      {
        name: "Stanford AI4ALL",
        url: "https://ai4all.spcs.stanford.edu/",
        details: ["Current 9th graders", "Stanford or online", "Online June 21 to July 2, 2027"],
        text: "Lectures, demos and team research projects in AI, with mentors from the Stanford AI Lab and industry.",
      },
    ],
  },
];

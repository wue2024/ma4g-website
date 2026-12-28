// Owner: Eileen. Edit this file to publish or update problems.
// Keep IDs in YYYY-MM-DD (week) or YYYY-MM (month) format for sorting.
// Inline math: $...$. Display math: $$...$$. Use String.raw template strings for LaTeX.
// See docs/updating-challenge-problems.md for publishing instructions.

export type ChallengeProblem = {
  id: string;
  period: string;
  author: string;
  body: string[];
  clues?: string[];
  hints?: string[];
  resources?: { label: string; href: string }[];
  solutionUrl?: string;
  solutionNote?: string;
  submissionUrl?: string;
};

export const discordUrl = "https://discord.gg/v32fxjUbgn";

// Set to the latest month whose submission form should be displayed.
// Set to null to close submissions. Older problems never display their submission links.
export const openMonthlyProblemId: string | null = "2026-12";

export const weeklyProblems: ChallengeProblem[] = [
  {
    id: "2026-05-03",
    period: "May 3–9, 2026",
    author: "Ellie Su",
    body: [
      "How many real solutions does the following equation have?",
      String.raw`$$\sqrt{x+2}+\sqrt{6-x}=\sqrt{4+\sqrt{16-(x-2)^2}}$$`,
    ],
    solutionNote: "No official solution has been published for this problem yet.",
  },
  {
    id: "2026-04-26",
    period: "April 26 – May 2, 2026",
    author: "Violette Yang",
    body: [
      String.raw`Find the smallest positive integer $n$ such that $n\equiv 2\pmod{9}$, $n\equiv 5\pmod{11}$, and $n\equiv 7\pmod{13}$.`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-02.pdf",
  },
  {
    id: "2026-04-19",
    period: "April 19–25, 2026",
    author: "Melody Wu",
    body: [
      "A soccer ball is made of black pieces (pentagons) and white pieces (hexagons). How many black pieces are there in a soccer ball?",
    ],
    solutionUrl: "/challenge-problems/solutions/week-03.pdf",
  },
  {
    id: "2026-04-12",
    period: "April 12–18, 2026",
    author: "Emma Yu",
    body: [
      String.raw`Let $f(x)=x^3+20x^2+26x+4$, and let $r,s,t$ be the roots of $f(x)$. Solve for $$\frac{1}{r^2}+\frac{1}{s^2}+\frac{1}{t^2}.$$`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-04.pdf",
  },
  {
    id: "2026-04-04",
    period: "April 4–11, 2026",
    author: "Melody Wu",
    body: [
      "Jeff has $n$ beavers. If he places them in groups of 4, he will have 3 beavers left. If he places them in groups of 6, he will have 1 beaver left. If he places them in groups of 9, he will have 4 beavers left. Find the second smallest number of beavers that Jeff can have.",
    ],
    solutionUrl: "/challenge-problems/solutions/week-05.pdf",
  },
  {
    id: "2026-03-29",
    period: "March 29 – April 4, 2026",
    author: "Helen Wan",
    body: [
      "Consider a square pyramid with base side length of 20 cm. The pyramid is placed so that the four corners are $(0,0)$, $(0,20)$, $(20,0)$, and $(20,20)$. A plane containing the vertex, $(0,1)$ and $(1,0)$ is used to “shave” off an edge of the pyramid. A second shave is made with a plane containing the vertex, $(0,2)$ and $(2,0)$. Find the ratio between the volume of the piece shaved off the first time, and the volume of the piece shaved off the second time.",
    ],
    solutionUrl: "/challenge-problems/solutions/week-06.pdf",
  },
  {
    id: "2026-03-22",
    period: "March 22–28, 2026",
    author: "Avery Xu",
    body: [
      "How many ordered pairs of positive integers $(a,b)$ satisfy $a^3b^2=20^{26}$?",
    ],
    solutionUrl: "https://www.instagram.com/p/DWftcCqlWKo/?img_index=2",
  },
  {
    id: "2026-03-15",
    period: "March 15–21, 2026",
    author: "Thanishkka Vijayabaskar",
    body: [
      "Five wizards Aldric, Brina, Cedric, Daria, and Eamon are guarding five potion bottles, numbered 1 through 5. Each bottle has a unique color: red, blue, green, yellow, and purple. Each wizard knows exactly two bottles, and makes a statement about them: Aldric knows bottles 1 and 3; he says: \"Bottle 1 is not green or red, and bottle 3 is not red or blue.\" Brina knows bottles 2 and 4; she says: \"Bottle 2 is not red, blue, or purple.\" Cedric knows bottles 3 and 5; he says: \"Bottle 3 is not purple, and bottle 5 is not red.\" Daria knows bottles 1 and 5; she says: \"Bottle 5 is not blue or green.\" Eamon knows bottles 2 and 3; he says: \"Bottle 2 is not green.\" Determine which bottle is green.",
    ],
    solutionNote: "The original solution link points to a different problem. A corrected solution is not yet available.",
  },
  {
    id: "2026-03-08",
    period: "March 8–14, 2026",
    author: "Adwita Mandiwal",
    body: [
      "Tom puts 2 red and 2 green roses in a circle. A 4-sided dice has the numbers 45, 90, 135 and 180. Tom rolls the dice, and whatever number it lands on is how many degrees clockwise he rotates the circle of roses. If roses of the same color are indistinguishable, what is the probability that after 2 dice rolls, the positions that initially had red roses still have red roses?",
    ],
    solutionUrl: "/challenge-problems/solutions/week-09.pdf",
  },
  {
    id: "2026-03-01",
    period: "March 1–7, 2026",
    author: "Angie Huang",
    body: [
      String.raw`Quadrilateral $ABCD$ has $\angle BAC=36^\circ$, $\angle ACB=64^\circ$, and $\angle ACD=80^\circ$. Let the circumcircle of $\triangle ABC$ intersect segment $AD$ at $E$. Given $CD=1$ and $AD=3$, find $AE$. Enter your answer as a simplified fraction.`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-10.pdf",
  },
  {
    id: "2026-02-22",
    period: "February 22–28, 2026",
    author: "Avery Xu",
    body: [
      String.raw`In $\triangle ABC$, a cevian measuring 6 cm extending from vertex $A$ divides $BC$ into segments measuring 4 cm and 14 cm. If the cevian makes an acute angle $\theta$ with the 14 cm portion of $BC$, and $\sin\theta=\frac45$, what is the length of the median to $BC$?`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-11.pdf",
  },
  {
    id: "2026-02-15",
    period: "February 15–21, 2026",
    author: "Adwita Mandiwal",
    body: [
      "A box contains 6 red, 4 blue, and 4 green marbles. If 6 marbles are taken out, what is the probability that at least 1 marble of every color was taken out?",
    ],
    solutionUrl: "/challenge-problems/solutions/week-12.pdf",
  },
  {
    id: "2026-02-01",
    period: "February 1–6, 2026",
    author: "Aashita Mandiwal",
    body: [
      String.raw`Joe is playing a game with infinite cups where he wants to maximize the number of points he earns. Joe plays by tossing ping pong balls into cups, starting with cup 1, and continues until he misses. He makes each shot with $\frac13$ probability, and the number of points he earns is $i$, where the $(i+1)$th cup was his first miss. What is the expected number of points he earns? Express your answer as a common fraction.`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-13.pdf",
  },
  {
    id: "2026-01-25",
    period: "January 25–31, 2026",
    author: "Elaine Zhou",
    body: [
      "Seven balls are numbered 1 through 7. There are three buckets; one red, one green, and one blue. How many ways are there to put them into the buckets such that no two consecutively numbered balls go into the red and green buckets, no three consecutively numbered balls go into the blue bucket (but two consecutively numbered balls can), and the blue bucket can't be empty?",
    ],
    solutionUrl: "/challenge-problems/solutions/week-14.pdf",
  },
  {
    id: "2026-01-18",
    period: "January 18–24, 2026",
    author: "Adwita Mandiwal",
    body: [
      "Annette has 5 Russian dolls, all of distinct heights. Every hour, she paints one of them. What is the probability she paints the shortest one after the tallest one, but before the second-tallest one?",
    ],
    solutionUrl: "/challenge-problems/solutions/week-15.pdf",
  },
  {
    id: "2026-01-11",
    period: "January 11–17, 2026",
    author: "Sophia Jin",
    body: [
      String.raw`What is the value of the sum $\frac13+\frac29+\frac3{27}+\frac4{81}+\cdots$?`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-16.pdf",
  },
  {
    id: "2026-01-04",
    period: "January 4–10, 2026",
    author: "Thanishkka Vijayabaskar",
    body: [
      "Five friends (Ava, Ben, Clara, Daniel, and Emma) had a pizza party. The next morning, the last slice of pizza was gone, and only one of them could have eaten it. When questioned, they each made the following statements:",
      "Ava: Either Ben or Clara ate the pizza.",
      "Ben: I didn’t eat the pizza.",
      "Clara: Daniel ate the pizza.",
      "Daniel: It wasn’t me.",
      "If the one who ate the pizza lied, and the other three told the truth, who ate the pizza?",
    ],
    solutionUrl: "/challenge-problems/solutions/week-17.pdf",
  },
  {
    id: "2025-12-28",
    period: "December 28, 2025 – January 3, 2026",
    author: "Avery Xu",
    body: [
      "Let $x$ and $y$ be positive 3-digit multiples of 11, where the digits of $x$ are the digits of $y$ reversed, and $x>y$. Given that $x+y$ is a multiple of 13 and $x-y=198$, find the values of $x$ and $y$.",
    ],
    solutionUrl: "/challenge-problems/solutions/week-18.pdf",
  },
  {
    id: "2025-12-21",
    period: "December 21–27, 2025",
    author: "Adya Garg",
    body: [
      String.raw`Given that $2x^4-9x^3-22x^2+9x+2=0$, find all possible values of $x-\frac1x$.`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-19.pdf",
  },
  {
    id: "2025-12-14",
    period: "December 14–20, 2025",
    author: "Fiona Liu",
    body: [
      String.raw`Suppose $a+b+c=9$ and $$\frac1{a+b}+\frac1{b+c}+\frac1{c+a}=6.$$ What is the value of $$\frac{a}{b+c}+\frac{b}{c+a}+\frac{c}{a+b}?$$`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-20.pdf",
  },
  {
    id: "2025-12-07",
    period: "December 7–13, 2025",
    author: "Ivy Guo (MA4G 2025)",
    body: [
      String.raw`Let $ABC$ be a triangle with $\angle A=20^\circ$, $\angle B=\angle C=80^\circ$, and $BC=2025$. Let $P$ be a point on side $AC$ and let $Q$ be a point inside $\triangle ABC$ such that $AP=PQ=QB$ and $PQ\parallel AB$. Find the value of this common length.`,
    ],
    solutionUrl: "/challenge-problems/solutions/week-21.pdf",
  },
];

export const monthlyProblems: ChallengeProblem[] = [
  {
    id: "2026-12",
    period: "December 2026",
    author: "Elaine Zhou",
    body: [
      "Hubert the frog is hopping on lily pads. He starts on pad 1 and wants to reach pad 7, where the row of lily pads ends. He can either hop two pads forward or one pad backwards on any given move (with the exception of pad 1, where he can only hop forwards), and chooses moves with equal probability. There is a trampoline on pad 2 that can launch him forward to pad 5, and a catapult on pad 6 that sends him back to the beginning. If he lands on pad 2 or pad 6, he is guaranteed to be launched by the trampoline or catapult. If trampoline and catapult launches count as jumps, what is the expected number of jumps it will take for Hubert to reach pad 7?",
    ],
    submissionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdPSUtoK9axptz6Yia6Yl_j0Jdgg3DZWF1BNOcxzfZCNzzOrg/viewform?usp=dialog",
  },
  {
    id: "2026-04",
    period: "April 2026",
    author: "Aashita Mandiwal",
    body: [
      String.raw`Circle $\omega$ has center $O$ and radius 4. A point $A$ is drawn such that $OA=8$. A line $\ell$ is drawn through $A$ that intersects $\omega$ at two distinct points, $B$ and $C$, with $AB<AC$. The circumcircle of $\triangle ABO$ intersects $\omega$ again at $P$, and $BP$ and $OA$ intersect at $X$ such that $BX=\sqrt6$ and $PX=2\sqrt6$. Compute the length of $AP$.`,
    ],
    hints: [
      "Recall that if two chords are the same length, their corresponding arcs have the same measure.",
      "A quadrilateral in a circle is a cyclic quadrilateral, which has several useful properties you might be able to use.",
    ],
  },
  {
    id: "2026-03",
    period: "March 2026",
    author: "Eileen Wu",
    body: [
      "Lovelace Middle School has four students, who are each reading a different book and finish at different times. These four students are Annie, Samantha, Aaniya, and Trent. Their last names are Lee, Zhang, Smith, and Singh (not respectively). They are either reading Catch-22, Romance of the Three Kingdoms, 1984, or One Hundred Years of Solitude. Determine the correct full names of each student, which book they were reading, and the order they finished their books, based on the following clues:",
    ],
    clues: [
      "Trent, who did not finish first or last, has the shortest last name.",
      "Aaniya loves large numbers. The number in her book title is greater than sixty-seven.",
      "Annie finished before Trent. Aaniya, who did not finish last, finished after Trent.",
      "The student with last name Lee read Catch-22, while the student with the last name Smith read Romance of the Three Kingdoms.",
      "Zhang's first name has the same number of letters as her book title does words.",
    ],
  },
  {
    id: "2026-02",
    period: "February 2026",
    author: "Chelsea Lu",
    body: [
      String.raw`Jeffrey rolls three fair six-sided dice. What is the probability that the mean of the three results is equal to the median of the three results? Express the probability as $\frac mn$ in lowest terms and compute $m+n$.`,
    ],
    hints: [
      String.raw`Let the three rolls be rearranged in nondecreasing order: $a\le b\le c$. Then the median is $b$. Translate “mean equals median” into the equation $\frac{a+b+c}{3}=b$.`,
      "Interpret the condition the problem gives: it forces $a,b,c$ to be in arithmetic progression (equally spaced). Now count how many such triples can happen with values 1 through 6, and remember to convert from sorted triples to ordered dice outcomes.",
    ],
    resources: [
      {
        label: "Video resource",
        href: "https://youtu.be/P2N_ax2ZXHY?si=BLZVft6I12mznvcW",
      },
      {
        label: "Discussion of dice medians",
        href: "https://math.stackexchange.com/questions/2103863/probability-of-getting-a-specific-median-from-three-dice-rolls",
      },
    ],
  },
  {
    id: "2026-01",
    period: "January 2026",
    author: "Ella Zheng",
    body: [
      "Beary the bear is trying to catch her brunch, invisible salmon! She wakes up every day at a random time between 7:30 and 8:00 AM and takes 15 minutes to reach the river. She waits at the river for 20 minutes. If no salmon appear, she leaves, but 10 minutes later she will regret her decision and return to wait for 15 more minutes. If still no fish appear, then she will go back to her den and instead will eat mushrooms. The salmon at the river come at a random time between 7:55 and 8:30 AM, and if they don’t see Beary, they will be visible for 5 minutes. Otherwise, they will stay invisible and leave immediately. What is the probability that Beary eats mushrooms for brunch on a given day?",
    ],
    hints: [
      "Write the times that Beary will get to the river in terms of the time that she wakes up.",
      "Try to think geometrically and compare Beary's time with the salmon's time.",
      "What are the conditions that Beary eats mushrooms?",
    ],
    resources: [
      {
        label: "AoPS: Geometric probability",
        href: "https://artofproblemsolving.com/wiki/index.php?title=Geometric_probability",
      },
    ],
  },
  {
    id: "2025-12",
    period: "December 2025",
    author: "Eileen Wu",
    body: [
      String.raw`Given that $$a_n=(6+\sqrt{35})^n+(6-\sqrt{35})^n,$$ what is the remainder when $a_{2025}$ is divided by 7?`,
    ],
    hints: [
      "Compute a few small terms. Do you notice anything about these values?",
      String.raw`Expand $(6+\sqrt{35})^2$. Try to rewrite it using only integers and $(6+\sqrt{35})$. Do the same for $(6-\sqrt{35})^2$. See if you notice a pattern.`,
      String.raw`If $(6+\sqrt{35})^2$ can be written using $(6+\sqrt{35})$ and a constant, then $(6+\sqrt{35})^n$ can be written using earlier powers. The same applies to $(6-\sqrt{35})^n$. This means any term can be expressed in terms of the previous two terms.`,
      "Once you find a recurrence, reduce it modulo 7. Compute several terms mod 7 and look for a repeating pattern.",
    ],
    resources: [
      {
        label: "AoPS: Modular arithmetic",
        href: "https://artofproblemsolving.com/wiki/index.php/Modular_arithmetic/Introduction",
      },
    ],
  },
];

export function newestFirst(problems: ChallengeProblem[]): ChallengeProblem[] {
  return [...problems].sort((a, b) => b.id.localeCompare(a.id));
}

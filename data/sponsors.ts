// Owner: Eileen. Current means the sponsors listed for the 2026 contest.
// Update the two lists together when a new contest season's sponsors are confirmed.
export type Sponsor = {
  name: string;
  logo: string;
  description: string;
};

export const currentSponsors: Sponsor[] = [
  {
    name: "Hudson River Trading",
    logo: "/images/sponsors/hudson-river-trading.png",
    description: "A quantitative trading firm that develops technology and mathematical models for financial markets. HRT provided merchandise for the 2026 award ceremony.",
  },
  {
    name: "Jane Street",
    logo: "/images/sponsors/jane-street.png",
    description: "A global quantitative trading firm with a focus on problem solving and technology. Jane Street contributed merchandise for the 2025 and 2026 competitions.",
  },
  {
    name: "Automation Anywhere",
    logo: "/images/sponsors/automation-anywhere.webp",
    description: "An automation software company. Automation Anywhere donated telescopes as competition prizes, helping award recipients explore science beyond the classroom.",
  },
  {
    name: "Wolfram Alpha",
    logo: "/images/sponsors/wolfram.png",
    description: "Wolfram develops computational tools for mathematics, science and technology. In 2026, every contestant received a free one-month WolframOne subscription.",
  },
  {
    name: "Art of Problem Solving (AoPS)",
    logo: "/images/sponsors/aops.png",
    description: "AoPS provides mathematics courses, books and resources for problem solvers. Its gift cards were among the prizes for the 2026 competition's challenges and awards.",
  },
];

export const pastSponsors: Sponsor[] = [
  {
    name: "D. E. Shaw & Co.",
    logo: "/images/sponsors/de-shaw.png",
    description: "A global investment and technology development firm. D. E. Shaw provided financial support for the 2025 competition.",
  },
  {
    name: "Hewlett Packard Enterprise",
    logo: "/images/sponsors/hpe.png",
    description: "A technology company working in computing, networking and data. HPE supported past MA4G competitions.",
  },
  {
    name: "J.P. Morgan Chase",
    logo: "/images/sponsors/jpmorgan.png",
    description: "A global financial services firm and past sponsor of MA4G's annual competitions.",
  },
  {
    name: "MATHCOUNTS",
    logo: "/images/sponsors/mathcounts.png",
    description: "A nonprofit that offers middle school students opportunities to build confidence in mathematics through competitions and programs. MATHCOUNTS was a past MA4G partner.",
  },
  {
    name: "AI4ALL",
    logo: "/images/sponsors/ai4all.png",
    description: "A nonprofit focused on expanding access to artificial intelligence education. AI4ALL was a past MA4G partner.",
  },
  {
    name: "Non-Trivial",
    logo: "/images/sponsors/non-trivial.svg",
    description: "An organization that supports young people in exploring important global challenges. Non-Trivial is among the past supporters acknowledged in the MA4G newsletter.",
  },
];

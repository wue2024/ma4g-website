import { contests } from "./contests";

export type NavItem = {
  label: string;
  href: string;
  // Pages listed in the dropdown. Leave out for a plain link.
  children?: { label: string; href: string }[];
};

// The navbar menu, in order.
export const navigation: NavItem[] = [
  { label: "2026 Contest", href: "/" },
  {
    label: "Past Contests",
    href: "/past-contests",
    children: contests.map(({ year }) => ({
      label: String(year),
      href: `/past-contests/${year}`,
    })),
  },
  {
    label: "About Us",
    href: "/about/our-team",
    children: [
      { label: "Our Team", href: "/about/our-team" },
      { label: "Alumni", href: "/about/alumni" },
      { label: "Why MA4G?", href: "/about/why-ma4g" },
      { label: "Sponsors", href: "/about/sponsors" },
    ],
  },
  {
    label: "Challenge Problems",
    href: "/challenge-problems",
    children: [
      { label: "Problem of the Week", href: "/challenge-problems/problem-of-the-week" },
      { label: "Problem of the Month", href: "/challenge-problems/problem-of-the-month" },
    ],
  },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Newsletter", href: "/newsletter" },
  {
    label: "Additional Resources",
    href: "/resources",
    children: [
      { label: "Competition Video Blogs", href: "/resources/competition-videos" },
      { label: "Summer Programs", href: "/resources/summer-programs" },
      { label: "Online Resources", href: "/resources/online-resources" },
      { label: "Inspirational Quotes", href: "/resources/inspirational-quotes" },
      { label: "Math Games and Fun", href: "/resources/math-games" },
    ],
  },
];

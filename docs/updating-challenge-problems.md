# Updating Challenge Problems (Owner: Eileen)

The landing page is `/challenge-problems`. The full archives are
`/challenge-problems/problem-of-the-week` and
`/challenge-problems/problem-of-the-month`.

## One-time setup

Run `npm install katex@0.19.4` at the root of the repository to install the
LaTeX renderer, then commit your updated package.json and package-lock.json.
This adds the dependency without replacing your teammates' package changes.

## Publish a problem

Edit `data/challenge-problems.ts`. Copy an existing entry in
`weeklyProblems` or `monthlyProblems`. The pages automatically sort by ID,
newest first, and show the first entry as the latest problem.

- Weekly IDs use YYYY-MM-DD (the first date in the published week).
- Monthly IDs use YYYY-MM (for example, 2027-01).
- Edit the period, author and body. Each body string is a paragraph.
- Use `clues` for numbered clues in a logic problem.
- Write math between dollar signs: `$x^2$` (inline) or
  `$$\frac{a}{b}$$` (display). Use a String.raw template literal if your
  math includes backslashes, for example:

```ts
{
  id: "2027-01-03",
  period: "January 3–9, 2027",
  author: "Problem author",
  body: [String.raw`Find the value of $\frac{1}{2}+\frac{1}{3}$.`],
}
```

- Hints belong in a `hints` string array. Each hint becomes its own
  closed, clickable disclosure. Use the same LaTeX syntax in hints.
- Resources use `{ label: "Resource title", href: "https://..." }`.
- Upload official weekly solution PDFs to
  `public/challenge-problems/solutions/`. Link a file from the entry with
  `solutionUrl: "/challenge-problems/solutions/my-solution.pdf"`.
  If no solution is available, leave out solutionUrl; optional
  solutionNote can explain why.

## Open or close monthly submissions

Put the new form URL in the newest monthly problem's `submissionUrl`.
Set `openMonthlyProblemId` to that newest problem's ID. To close
submissions, set `openMonthlyProblemId = null`. Archived problems never
render a submission link, even if their previous URL is left in the data.

Run `npm run build`, then `npm run dev` and check the page, PDF links and
hint disclosures. No need to create another route per week or month.

## Migration notes

- Weekly problems: all 21 entries from the original current and past Problems
  of the Week pages (December 2025–May 2026). All image-only math statements
  were transcribed as text/LaTeX. The Discord QR image is the original website
  asset; the join link is the published invite. The March 22–28 solution
  was published as an Instagram post and remains an external link.
- The March 15–21 wizards problem's original solution link led to the March
  8–14 roses problem. A corrected solution needs to be supplied. The latest
  May weekly problem does not currently have a published solution.
- Monthly problems: December 2025, January–April 2026, and December 2026,
  sourced from the original monthly pages and the repository's newsletters.
  The December 2026 submission URL is the one published in that newsletter;
  the team should confirm it is accessible and accepting responses.
- The February 2026 first hint has been typeset with non-strict inequalities
  to match its instruction to sort in nondecreasing order.
- Original page URLs: https://www.mathandai4girls.org/problem-of-the-week,
  https://www.mathandai4girls.org/current-problem-of-the-week,
  https://www.mathandai4girls.org/past-problems-of-the-week,
  https://www.mathandai4girls.org/potm, and the individual month pages.

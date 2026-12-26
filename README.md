# ma4g-website

The Math and AI 4 Girls website, built with Next.js, React and TypeScript.

## Run it locally

Install [Node.js](https://nodejs.org/) 20.9 or newer. The first time, and whenever `package.json` changes, run:

```
npm install
```

Then start the site and open http://localhost:3000. It updates as you save files.

```
npm run dev
```

Before pushing, run `npm run build` to catch errors.

## Where things are

* `app/`: pages. The folder path is the URL, and `page.tsx` is the page.
* `app/layout.tsx`: wraps every page with the navbar, footer and shared styles
* `components/`: reusable pieces, one folder each
* `data/`: content that repeats, such as team members, contest years and the navbar menu
* `docs/`: step-by-step guides for updating the site
* `styles/variables.css`: colors, fonts and page width
* `styles/base.css`: default styles for every page
* `public/`: images and fonts. `public/images/logo.png` is used as `/images/logo.png`.

The comment inside each page lists what it still needs.

| Page | URL | File | Owner |
| --- | --- | --- | --- |
| 2026 Contest (home) | `/` | `app/page.tsx` | Not assigned |
| Past Contests | `/past-contests` | `app/past-contests/page.tsx` | Eileen |
| Each year, 2021 to 2026 | `/past-contests/2026` | `app/past-contests/[year]/page.tsx` | Eileen |
| Our Team | `/about/our-team` | `app/about/our-team/page.tsx` | Thanishkka |
| Alumni | `/about/alumni` | `app/about/alumni/page.tsx` | Thanishkka |
| Why MA4G? | `/about/why-ma4g` | `app/about/why-ma4g/page.tsx` | Thanishkka |
| Current Sponsors (logos) | `/about/sponsors` | `app/about/sponsors/page.tsx` | Eileen |
| Challenge Problems | `/challenge-problems` | `app/challenge-problems/page.tsx` | Eileen |
| Problem of the Week | `/challenge-problems/problem-of-the-week` | `app/challenge-problems/problem-of-the-week/page.tsx` | Eileen |
| Problem of the Month | `/challenge-problems/problem-of-the-month` | `app/challenge-problems/problem-of-the-month/page.tsx` | Eileen |
| Sponsors | `/sponsors` | `app/sponsors/page.tsx` | Eileen |
| Newsletter | `/newsletter` | `app/newsletter/page.tsx` | Thanishkka |
| Additional Resources | `/resources` | `app/resources/page.tsx` | Thanishkka |
| Competition Video Blogs | `/resources/competition-videos` | `app/resources/competition-videos/page.tsx` | Thanishkka |
| Summer Programs | `/resources/summer-programs` | `app/resources/summer-programs/page.tsx` | Thanishkka |
| Online Resources | `/resources/online-resources` | `app/resources/online-resources/page.tsx` | Thanishkka |
| Inspirational Quotes | `/resources/inspirational-quotes` | `app/resources/inspirational-quotes/page.tsx` | Thanishkka |
| Math Games and Fun | `/resources/math-games` | `app/resources/math-games/page.tsx` | Thanishkka |

## Common changes

**Edit the navbar or footer:** change its files in `components/`. Every page updates.

**Update team members or move them to alumni:** follow [docs/updating-the-team.md](docs/updating-the-team.md).

**Update the numbers, graphs and studies on Why MA4G?:** edit `data/research.ts`. Graph pictures go in `public/images/why-ma4g`. Link every number to the source you found it in.

**Update the resource pages:** each page has its own file in `data/resources/`: `calendar.ts`, `summer-programs.ts`, `online-resources.ts`, `quotes.ts`, `videos.ts` and `games.ts`. Copy an entry, change the text and save. Pictures go in `public/images/resources`. Update the calendar and summer program dates every winter.

**Post a newsletter:** put a picture in `public/images/newsletter`. Copy a file in `data/newsletters/`, name it like `january-2027.md` and replace the text. In that file, `##` starts a section heading, `**words**` is bold, `*words*` is italic and `[words](link)` makes a link. Keep the wording exactly as the newsletter team wrote it. Then add an entry at the top of the list in `data/newsletters.ts`, with a `slug` that matches the file name without `.md`.

**Connect the newsletter form:** the form is in `components/newsletter-signup/`. It does not save or send anything yet, and tells visitors so. The connection goes in `subscribe.ts`.

**Change the navbar links:** edit `data/navigation.ts`. Contest years are added to the menu automatically.

**Style a page:** create `page.module.css` next to its `page.tsx`, add `import styles from "./page.module.css";`, and use `className={styles.example}`. These styles only affect that page.

**Add a component:** copy `components/footer/`, then rename the folder, files and function. Import it on a page and use it like `<TeamCard name="..." />`.

**Add a page:** copy an existing page folder inside `app/`, then change the title, heading and function name.

**Add a contest year:** add an entry to `data/contests.ts`. All years share one layout.

**Link to another page:** use `<Link href="/about/alumni">` from `next/link`.

**Switch fonts:** both font sets below are in the repo. Gabarito is active; swap the commented block in `styles/variables.css` to use Archivo and Hanken Grotesk.

## Still to do

* Content and design for every page
* Newsletter sign-up popup, and the sign-up form at the bottom of every page
* Newsletter backend: connecting the sign-up form, subscriber database, sending emails, password-protected posting page, moving over current subscribers
* LaTeX support for the challenge problems
* Hosting and connecting mathandai4girls.org

## Project notes

Page splits

Eileen:
* Past contests
* About Us / Sponsors
* Challenge Problems / POTW
* Challenge Problems / POTM
* Sponsors

Thanishkka:
* About Us / Our Team
* About Us / Alumni
* About Us / Why MA4G?
* Additional Resources
* Newsletter

Colors
* #4B1D6B (deep purple): headers, key elements
* #6A3FA0 (royal purple): navigation, buttons
* #BFA7E6 (lavender): backgrounds, sections
* #E9DDF7 (soft lilac): cards, subtle sections
* #F7C8E0 (blush pink): highlights, accents
* #D63384 (magenta pink): CTAs, important links
* #2B1B45 (midnight purple): footer, contrast text
* #A3B3E1 (periwinkle): secondary accents
* #D8ECFF (ice blue): subtle backgrounds
* #FAFAFC (cream white): main background

Specifications
* No gradients
* No rounded boxes
* No glass cards
* Must be sized properly for desktop and mobile

Fonts

Gabarito Prompt:
Typography rules for this project:
- Headings: Gabarito, weight 700, letter-spacing -0.02em.
- Body text: Gabarito, weight 400, 17px, line-height 1.5, at most 75 characters per line.
- Gabarito is the only family. Do not use Inter, Geist, Roboto, Arial, Space Grotesk, Sora, Instrument Serif, Fraunces, Bricolage Grotesque, Newsreader or system-ui, not even as a fallback.
- Download the files from Google Fonts and self-host them (@font-face or your framework's font loader). Do not link to fonts.googleapis.com.
- Define the fonts as CSS variables and use the variables everywhere.
- Headings clearly larger and heavier than body text. Never set one word of a heading in a different font or in italic.
- No monospace for numbers, dates or labels. Use font-variant-numeric: tabular-nums.
- No uppercase label above headings, no 01/02/03 numbering, no middle dots between metadata, no arrow after links.

Archivo Prompt:
Typography rules for this project:
- Headings: Archivo, weight 700. Load the width axis and set headings at font-stretch: 125%. Use it only for short headings of a few words and the logo, never for body text, buttons or navigation.
- Body text: Hanken Grotesk, weight 400, 17px, line-height 1.5, at most 75 characters per line.
- Use these two families only. Do not use Inter, Geist, Roboto, Arial, Space Grotesk, Sora, Instrument Serif, Fraunces, Bricolage Grotesque, Newsreader or system-ui, not even as a fallback.
- Download the files from Google Fonts and self-host them (@font-face or your framework's font loader). Do not link to fonts.googleapis.com.
- Define the fonts as CSS variables and use the variables everywhere.
- Headings clearly larger and heavier than body text. Never set one word of a heading in a different font or in italic.
- No monospace for numbers, dates or labels. Use font-variant-numeric: tabular-nums.
- No uppercase label above headings, no 01/02/03 numbering, no middle dots between metadata, no arrow after links.

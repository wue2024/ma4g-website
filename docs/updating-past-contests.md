# Updating Past Contests

The archive is at `/past-contests`. All year pages use the same layout at
`app/past-contests/[year]/page.tsx`. No need to create a new page for each year.

## Add or edit a contest

1. Open `data/contests.ts` and copy a complete year entry. Add the new year at
   the top of the array; the archive and navbar update automatically.
2. Set the year, the source URL (for editorial reference), and the YouTube
   video ID (the characters after `v=` in the watch URL). If there is no video
   yet, omit `youtubeId`; the page links to the ceremony presentation instead.
3. Edit the award groups, honorable mentions and special awards. Each recipient
   has a name, optional detail (state and grade if published), and optional
   place. Only use a place when the results explicitly publish a rank or state
   that the group is in order.
4. Add the year's sponsors, speakers and team credits under `acknowledgments`.
5. Put the contest's problem set, solutions, presentation, etc. in
   `public/contests/<year>/` and add their labels and paths to `links`.
   A file named `public/contests/2027/problem-set.pdf` is linked as
   `/contests/2027/problem-set.pdf`. External resources may use full HTTPS URLs.
   For a temporarily inaccessible resource, add `unavailable: true` to keep
   the original URL for editors but show an honest unavailable label to visitors.
   Remove the flag after replacing or fixing the URL. Do not add the generic
   Competition Rules and FAQ link to archived results.
6. Run `npm run build` and open the new year page at a desktop and mobile width.

## Migration notes

- The official MA4G results pages for 2021–2025 and `/copy-of-2025` for 2026
  are the source for the archived winner lists and the specific acknowledgments.
- All available 2022–2026 Wix-hosted problem sets, solutions and presentations
  have been copied locally to prevent links breaking when the domain moves.
  The 2021 Kahoot links remain external and returned HTTP 200 during testing.
  The original 2021 Google Drive problem set and solutions returned HTTP 404;
  the Google Slides presentation returned HTTP 410. These links are marked
  unavailable until the team can provide working access or replacement files.
- 2025's original page provides presentation slides but no ceremony recording.
  Add the official YouTube ID once a recording is available.
- 2021's original results page does not list named acknowledgments. The page
  includes a general thank-you until official credits are supplied.
- The 2026 source gives Angie Zhu's state as MD in the Top 10 and MA in the
  Inspire Award listing. Both are preserved as published; confirm with the
  results team before changing either.

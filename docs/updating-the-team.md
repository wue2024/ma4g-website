# Updating the team

For the communications lead, at the start of each year. You can do all of this on GitHub's website, with nothing to install. You need a GitHub account with access to this repo.

There are two files to edit and one photo folder:

* [data/roster.ts](../data/roster.ts): who is on which team, one line per person
* [data/people.ts](../data/people.ts): everyone's bio and photo file name
* [public/images/team](../public/images/team): the photos

To edit a file on GitHub, open it, click the pencil icon, make your changes, then click **Commit changes**.

## Before you start

Collect these from everyone, including returning members, since grades and schools change every year:

* Full name, team and role
* A short bio
* A photo, ideally square, with their face near the middle

Also ask whether they are happy to have their name, photo and bio online.

## Every year, in this order

1. **Add new photos.** Open the photo folder and choose **Add file**, then **Upload files**. Name each photo like `first-last.jpg`, in lowercase.
2. **Add new people to `people.ts`.** Copy the example at the top of the file and fill it in.
3. **Update bios in `people.ts`** for returning members.
4. **Add last year's leaders to alumni in `roster.ts`.** Past presidents go in `formerPresidents`. Past team leads go in `formerTeamLeads`, under their contest year. The Alumni page shows only names, roles and photos. Leave their bio and photo where they are. For other members who left, just delete their line.
5. **Add new members to `roster.ts`.** Copy a line in their team and change the name and role. Put team leads first.
6. **Update the presidents** at the top of `roster.ts`, including the "Outgoing" and "Incoming" titles.
7. **Check the site.** Look at the Our Team and Alumni pages.

## Example

This adds a new year of team leads. Paste it at the top of `formerTeamLeads`, so the newest year comes first:

```ts
{
  title: "2026",
  members: [
    { name: "Adya Garg", role: "Problem Set Team Lead" },
  ],
},
```

If Adya has left the team, also delete her line from the Problem Set Team. If she is staying, keep it.

## Removing someone completely

Delete their line in `roster.ts`, then their entry in `people.ts`, then their photo. The old versions stay in the repo's history, so tell the person who runs the website if someone needs those removed too.

## If something breaks

A mistake stops the site from building, and the message names the file and line. If you have the project on your computer, run `npm run build` to see it.

* **"is not assignable to type"** or **"is in data/roster.ts but not in data/people.ts"**: the name is spelled differently in the two files, or their bio is missing. The message usually suggests the right spelling.
* **"The photo ... is not in public/images/team/"**: the file name does not match. Capital letters and `.jpg` or `.png` count.
* **Any other error after an edit**: look for a missing comma, quotation mark or bracket. Each entry should look like the ones around it.

To undo a change, open the file on GitHub, click **History**, and copy back the older version.

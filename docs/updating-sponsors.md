# Updating Sponsors (Owner: Eileen)

Both sponsor pages are generated from `data/sponsors.ts`:

- `/about/sponsors`: only current sponsor logos, per the redesign.
- `/sponsors`: current sponsors followed by past sponsors and partners,
  with logos, descriptions, and a sponsorship contact link.

To add a sponsor, put its approved logo in `public/images/sponsors/`.
Copy an entry in the appropriate list and edit its name, logo path and
description. For example:

```ts
{
  name: "Organization name",
  logo: "/images/sponsors/organization.png",
  description: "A short verified description of the organization and its support.",
}
```

When a sponsor becomes a past sponsor, move its whole entry from
`currentSponsors` to `pastSponsors`. Do not duplicate it. Always verify
the current list against the competition team's confirmed sponsors. Use
accurate sponsor descriptions and only describe donated items if confirmed.

## Sources and verification

The five current sponsors are the five listed in the official 2026 results
and on the original Sponsors page. Logos for current sponsors and five past
sponsors/partners are original website assets. Non-Trivial is also listed
among the past and current supporters in the repository's newsletters and
its logo is from its official website. It is grouped with past supporters
because it is not listed among the 2026 sponsors.

The 2025 and 2026 award ceremony presentations substantiate the merchandise,
telescope, gift card and WolframOne subscription details. The redesign brief
specifies 2026 sponsors for now. Confirm the sponsor list before the next
competition season. The sponsorship contact uses the email address already
in the website's footer.

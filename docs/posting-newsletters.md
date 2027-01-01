# Posting newsletters

The private page at `/post-newsletter` is for writing newsletters and competition updates. It isn't in the menu.

* **Newsletter:** goes on the Newsletter page, and is emailed to subscribers.
* **Competition update:** is only emailed.

Subscribers are kept in [Kit](https://app.kit.com), which also sends the emails and adds an unsubscribe link. Never put the subscriber list in this project, because everyone can see it on GitHub.

## Set it up

Make a file called `.env.local` in the main project folder, next to `package.json`. GitHub ignores this file, so the password and key stay private. Restart the site after changing it.

```
NEWSLETTER_PASSWORD=at least 12 characters
KIT_API_KEY=the key from Kit
NEWSLETTER_EMAILS=draft
```

* `NEWSLETTER_PASSWORD`: the password for the page. Use a long one that isn't used anywhere else. Changing it logs everyone out.
* `KIT_API_KEY`: from Kit's Developer settings. It needs permission for subscribers, custom fields and emails, including sending. Without it, the sign-up form says sign-ups aren't open, and nothing is emailed.
* `NEWSLETTER_EMAILS`: `draft` saves each email as a draft in Kit, so you can check it there. `send` emails every subscriber as soon as you post. It only sends if this says exactly `send`.

Each `KIT_API_KEY` belongs to one Kit account, so anyone who signs up on your computer is added to the real list.

## Before turning on sending

* Host the site. Pictures and links in emails point to mathandai4girls.org, so they only work once the new site is there.
* Change `app/post-newsletter/storage.ts` to save to GitHub. A hosted site can't change its own files, so on the live site the page can send updates but can't post newsletters or upload pictures yet.
* Post one as a draft, and check it in Kit.
* Check that the host sets the `x-forwarded-for` header itself. The spam limits below use it to tell networks apart.

## Spam protection

* The sign-up form has a hidden box that only bots fill in. Those sign-ups are ignored.
* One network, such as a school, can sign up 40 people an hour, and the whole site 300. To change this, edit `components/newsletter-signup/subscribe.ts`.
* After 5 wrong passwords, a network has to wait 15 minutes to log in. To change this, edit `app/post-newsletter/actions.ts`.

This stops simple bots, not every bot. If fake sign-ups still get through, add a check like Cloudflare Turnstile, or ask new subscribers to confirm by email.

## Fix or remove a newsletter

Edit its text file in `data/newsletters/`. To remove it, delete that file and its entry in `data/newsletters.json`. Emails that were already sent can't be changed.

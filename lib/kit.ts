import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

// Kit (kit.com) keeps the subscriber list and sends the emails.
// Only use this file in code that runs on the server, because it uses the secret key.

const siteUrl = "https://www.mathandai4girls.org";

export function isKitConnected() {
  return Boolean(process.env.KIT_API_KEY);
}

async function callKit(path: string, body: object) {
  const response = await fetch(`https://api.kit.com/v4/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Kit-Api-Key": process.env.KIT_API_KEY ?? "",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Kit answered ${response.status} for ${path}`);
  return response.json();
}

// Returns false if Kit has the address but won't email it, for example after an unsubscribe.
export async function addSubscriber(firstName: string, lastName: string, email: string) {
  const subscriber = {
    first_name: firstName,
    email_address: email,
    fields: { last_name: lastName },
  };
  let result = await callKit("subscribers", subscriber);
  // Kit warns when the account has no "Last name" field yet, so add it and save again.
  if (result.warnings?.length) {
    await callKit("custom_fields", { label: "Last name" });
    result = await callKit("subscribers", subscriber);
  }
  return result.subscriber.state === "active";
}

// Turns newsletter text into the HTML of an email.
async function toEmailHtml(text: string) {
  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeRaw)
      .use(rehypeStringify)
      .process(text),
  );
  return (
    html
      // Links and pictures need the full address in an email.
      .replace(/(src|href)="\/(?!\/)/g, `$1="${siteUrl}/`)
      .replace(/<img /g, '<img style="max-width: 100%; height: auto;" ')
      // Kit treats {{ and {% as code.
      .replace(/\{(?=[{%])/g, "&#123;")
  );
}

// Emails every subscriber. Until NEWSLETTER_EMAILS is "send", it only saves a draft in Kit.
export async function emailSubscribers(subject: string, text: string) {
  const now = new Date().toISOString();
  const send = process.env.NEWSLETTER_EMAILS === "send";
  await callKit("broadcasts", {
    subject,
    content: await toEmailHtml(text),
    description: subject,
    preview_text: "",
    // Keeps it off Kit's own website. It still goes to subscribers.
    public: false,
    published_at: now,
    send_at: send ? now : null,
    // An empty filter means every subscriber.
    subscriber_filter: [],
  });
  return send ? ("sent" as const) : ("draft" as const);
}

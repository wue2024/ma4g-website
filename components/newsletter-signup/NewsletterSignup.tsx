"use client";

import { useId, useState } from "react";
import styles from "./NewsletterSignup.module.css";
import { subscribe, type SubscribeResult } from "./subscribe";

type Status = "ready" | "sending" | SubscribeResult;

const messages: Record<Status, string> = {
  ready: "",
  sending: "",
  subscribed: "You're subscribed! Look out for the next newsletter in your inbox.",
  "not-connected": "Sign-ups aren't open yet, so you haven't been added. Please check back soon.",
  "not-added":
    "We couldn't add that address. Please use the “Email us” link at the bottom of the page.",
  failed: "Something went wrong and you weren't added. Please check your email address and try again.",
};

// The newsletter sign-up form. It can go on any page.
export default function NewsletterSignup() {
  const id = useId();
  const [status, setStatus] = useState<Status>("ready");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? "").trim();

    setStatus("sending");
    try {
      const result = await subscribe({
        firstName: read("firstName"),
        lastName: read("lastName"),
        email: read("email"),
      });
      setStatus(result);
      if (result === "subscribed") form.reset();
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section className={styles.signup} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>Sign up for the newsletter</h2>
      {/* method="post" keeps names and emails out of the page address. */}
      <form method="post" className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor={`${id}-first`}>First name</label>
          <input id={`${id}-first`} name="firstName" autoComplete="given-name" maxLength={100} required />
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-last`}>Last name</label>
          <input id={`${id}-last`} name="lastName" autoComplete="family-name" maxLength={100} required />
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <button type="submit" disabled={status === "sending"}>
          Subscribe
        </button>
      </form>
      <p role="status" className={styles.message}>
        {messages[status]}
      </p>
    </section>
  );
}

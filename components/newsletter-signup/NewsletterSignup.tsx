"use client";

import { useEffect, useId, useRef, useState } from "react";
import { recall, remember } from "./memory";
import styles from "./NewsletterSignup.module.css";
import { subscribe, type SubscribeResult } from "./subscribe";

type Status = "ready" | "sending" | SubscribeResult;

const messages: Record<Status, string> = {
  ready: "",
  sending: "",
  subscribed: "Look out for the next newsletter in your inbox.",
  "not-connected": "Sign-ups aren't open yet, so you haven't been added. Please check back soon.",
  "not-added":
    "We couldn't add that address. Please use the “Email us” link at the bottom of the page.",
  "too-many": "There have been a lot of sign-ups, so you weren't added. Please try again in an hour.",
  failed: "Something went wrong and you weren't added. Please check your email address and try again.",
};

const subscribedKey = "newsletter-subscribed";

// True if someone signed up in this browser. The pop-up then stops opening by itself.
export function hasSubscribed() {
  return recall("always", subscribedKey) === "yes";
}

// The newsletter sign-up form. It can go on any page.
export default function NewsletterSignup() {
  const id = useId();
  const [status, setStatus] = useState<Status>("ready");
  const messageRef = useRef<HTMLParagraphElement>(null);
  const isSubscribed = status === "subscribed";

  // The form disappears after signing up, so move on to the message.
  useEffect(() => {
    if (isSubscribed) messageRef.current?.focus();
  }, [isSubscribed]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();

    setStatus("sending");
    try {
      const result = await subscribe({
        firstName: read("firstName"),
        lastName: read("lastName"),
        email: read("email"),
        trap: read("leave-empty"),
      });
      setStatus(result);
      if (result === "subscribed") remember("always", subscribedKey, "yes");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>
        {isSubscribed ? "You're subscribed!" : "Sign up for the newsletter"}
      </h2>
      {/* method="post" keeps names and emails out of the page address. */}
      {!isSubscribed && (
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
          {/* Hidden from people, including screen readers. Bots fill in every box. */}
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor={`${id}-trap`}>Leave this empty</label>
            <input id={`${id}-trap`} name="leave-empty" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      )}
      <p ref={messageRef} role="status" tabIndex={-1} className={styles.message}>
        {messages[status]}
      </p>
    </section>
  );
}

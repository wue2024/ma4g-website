"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { recall, remember } from "./memory";
import NewsletterSignup, { hasSubscribed } from "./NewsletterSignup";
import styles from "./NewsletterPopup.module.css";

// How long someone is on the website before the pop-up opens, and opens again.
const minutesBetween = 10;

const openEvent = "open-newsletter-popup";
const startKey = "newsletter-visit-started";
const openedKey = "newsletter-popup-opened";

// Any button can call this to open the pop-up.
export function openNewsletterPopup() {
  window.dispatchEvent(new Event(openEvent));
}

// The times are saved in the browser, so they carry on when the page changes.
function minutesSince(key: string) {
  const time = Number(recall("visit", key));
  return time ? (Date.now() - time) / 60_000 : Infinity;
}

function isTyping() {
  return Boolean(document.activeElement?.matches("input, textarea, select"));
}

// It's in app/layout.tsx, so it works on every page except the private posting page.
export default function NewsletterPopup() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isPrivatePage = pathname === "/post-newsletter";

  useEffect(() => {
    function open() {
      if (dialogRef.current?.open) return;
      dialogRef.current?.showModal();
      remember("visit", openedKey, String(Date.now()));
    }

    window.addEventListener(openEvent, open);
    if (isPrivatePage) return () => window.removeEventListener(openEvent, open);

    if (!recall("visit", startKey)) remember("visit", startKey, String(Date.now()));
    // Coming back to the Newsletter page soon after doesn't open it again.
    const openedLately = minutesSince(openedKey) < minutesBetween;
    if (pathname === "/newsletter" && !openedLately && !hasSubscribed()) open();

    // Opens by itself when the time is up, but never while someone is typing.
    const timer = setInterval(() => {
      const minutes = Math.min(minutesSince(startKey), minutesSince(openedKey));
      if (minutes < minutesBetween || hasSubscribed() || isTyping() || document.hidden) return;
      open();
    }, 5000);

    return () => {
      window.removeEventListener(openEvent, open);
      clearInterval(timer);
    };
  }, [pathname, isPrivatePage]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.popup}
      aria-label="Sign up for the newsletter"
      onClick={(event) => {
        // A click on the dialog itself is a click outside its content.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className={styles.content}>
        <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()}>
          Close
        </button>
        <NewsletterSignup />
      </div>
    </dialog>
  );
}

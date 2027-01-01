"use client";

import { usePathname } from "next/navigation";
import NewsletterSignup from "./NewsletterSignup";
import styles from "./BottomSignup.module.css";

// The Newsletter page has the form at the top instead, and the other page is private.
const pagesWithout = ["/newsletter", "/post-newsletter"];

// The sign-up form above the footer. It's in app/layout.tsx, so it's on every page.
export default function BottomSignup() {
  if (pagesWithout.includes(usePathname())) return null;

  return (
    <div className={styles.band}>
      <div className="container">
        <NewsletterSignup />
      </div>
    </div>
  );
}

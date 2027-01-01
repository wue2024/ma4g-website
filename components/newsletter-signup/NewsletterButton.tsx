"use client";

import { openNewsletterPopup } from "./NewsletterPopup";
import styles from "./NewsletterButton.module.css";

// Opens the newsletter pop-up. It can go on any page.
export default function NewsletterButton() {
  return (
    <button type="button" className={styles.button} onClick={openNewsletterPopup}>
      Sign up for the newsletter
    </button>
  );
}

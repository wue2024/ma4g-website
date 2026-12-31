import type { Metadata } from "next";
import { isKitConnected } from "@/lib/kit";
import { logOut } from "./actions";
import LoginForm from "./LoginForm";
import PostForm from "./PostForm";
import { isLoggedIn, isPasswordSet } from "./session";
import styles from "./page.module.css";

// Private page. It isn't in the menu, and search engines are asked to skip it.
export const metadata: Metadata = {
  title: "Post a newsletter",
  robots: { index: false, follow: false },
};

// Owner: Thanishkka
// How to set the password and connect Kit: see docs/posting-newsletters.md.
export default async function PostNewsletterPage() {
  if (!(await isLoggedIn())) {
    return (
      <>
        <h1>Post a newsletter</h1>
        {isPasswordSet() ? <LoginForm /> : <p>This page isn&apos;t set up yet.</p>}
      </>
    );
  }

  const emails = !isKitConnected()
    ? "off"
    : process.env.NEWSLETTER_EMAILS === "send"
      ? "send"
      : "draft";

  return (
    <>
      <div className={styles.heading}>
        <h1>Post a newsletter</h1>
        <form action={logOut}>
          <button type="submit">Log out</button>
        </form>
      </div>
      <PostForm emails={emails} />
    </>
  );
}

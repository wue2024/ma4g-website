import Link from "next/link";
import styles from "./Navbar.module.css";

// Owner: Thanishkka
// TODO: menu links, dropdowns and mobile menu. Page URLs are listed in README.md.
// If you use useState or onClick, add "use client"; as the first line of this file.
export default function Navbar() {
  return (
    <nav className={styles.navbar} aria-label="Main">
      <Link href="/">Math and AI 4 Girls</Link>
    </nav>
  );
}

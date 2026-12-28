import type { Metadata } from "next";
import Link from "next/link";
import { contests } from "@/data/contests";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Past Contests",
  description: "Explore past Math and AI 4 Girls competition results and materials.",
};

// Owner: Eileen
// Contest years and their pages are managed in data/contests.ts.
export default function PastContestsPage() {
  return (
    <>
      <header className={styles.header}>
        <h1>Past Contests</h1>
        <p>Explore competition results, award ceremonies, problem sets and solutions from previous years.</p>
      </header>
      <ul className={styles.contests}>
        {contests.map(({ year }) => (
          <li key={year}>
            <Link href={`/past-contests/${year}`} className={styles.contest}>
              <span className={styles.year}>{year}</span>
              <span className={styles.label}>Contest results and materials</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { monthlyProblems, newestFirst, weeklyProblems } from "@/data/challenge-problems";
import styles from "@/components/challenge-problems/ChallengeProblems.module.css";

export const metadata: Metadata = {
  title: "Challenge Problems",
  description: "Practice with Math and AI 4 Girls' weekly and monthly mathematics challenges.",
};

// Owner: Eileen
export default function ChallengeProblemsPage() {
  const week = newestFirst(weeklyProblems)[0];
  const month = newestFirst(monthlyProblems)[0];
  return (
    <>
      <header className={styles.header}>
        <h1>Challenge Problems</h1>
        <p>Explore our weekly and monthly math challenges, practice past problems, and test your problem-solving skills.</p>
      </header>
      <div className={styles.challengeGrid}>
        <section className={styles.challengeChoice}>
          <h2>Problem of the Week</h2>
          <p>Take on a weekly math challenge and submit your answers in our Discord community. Explore previous problems and official solutions.</p>
          <p className={styles.latestDate}>Latest problem: <strong>{week?.period ?? "Coming soon"}</strong></p>
          <Link className={styles.primaryButton} href="/challenge-problems/problem-of-the-week">View weekly problems</Link>
        </section>
        <section className={styles.challengeChoice}>
          <h2>Problem of the Month</h2>
          <p>Stretch your thinking with a monthly challenge. Try the latest problem or work through archived problems with optional hints.</p>
          <p className={styles.latestDate}>Latest problem: <strong>{month?.period ?? "Coming soon"}</strong></p>
          <Link className={styles.primaryButton} href="/challenge-problems/problem-of-the-month">View monthly problems</Link>
        </section>
      </div>
    </>
  );
}
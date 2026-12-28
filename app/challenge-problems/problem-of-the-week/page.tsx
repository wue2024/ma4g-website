import type { Metadata } from "next";
import { ChallengeHeader, DiscordPanel, LatestProblem, ProblemArchive } from "@/components/challenge-problems/ChallengeProblems";
import { newestFirst, weeklyProblems } from "@/data/challenge-problems";
import styles from "@/components/challenge-problems/ChallengeProblems.module.css";

export const metadata: Metadata = { title: "Problem of the Week" };

// Owner: Eileen. All problems are in data/challenge-problems.ts.
export default function ProblemOfTheWeekPage() {
  const [latest, ...archive] = newestFirst(weeklyProblems);
  return (
    <>
      <ChallengeHeader kind="week" />
      <div className={styles.weekTop}>
        {latest ? <LatestProblem problem={latest} /> : <p>Check back for our next weekly problem.</p>}
        <DiscordPanel />
      </div>
      <ProblemArchive problems={archive} />
    </>
  );
}

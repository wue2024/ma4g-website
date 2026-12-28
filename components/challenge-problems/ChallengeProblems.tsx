import Link from "next/link";
import type { ChallengeProblem } from "@/data/challenge-problems";
import { discordUrl } from "@/data/challenge-problems";
import MathText from "./MathText";
import styles from "./ChallengeProblems.module.css";

export function ChallengeHeader({ kind }: { kind: "week" | "month" }) {
  const weekly = kind === "week";
  return (
    <header className={styles.header}>
      <nav className={styles.breadcrumb} aria-label="Challenge problem navigation">
        <Link href="/challenge-problems">Challenge Problems</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{weekly ? "Problem of the Week" : "Problem of the Month"}</span>
      </nav>
      <h1>{weekly ? "Problem of the Week" : "Problem of the Month"}</h1>
      <p>{weekly
        ? "Challenge yourself with a new problem each week. Submit your answer in the MA4G Discord server to earn points."
        : "Try a new mathematical challenge each month. Work through the problem at your own pace and reveal hints only when you need them."}</p>
      <Link className={styles.otherLink} href={weekly ? "/challenge-problems/problem-of-the-month" : "/challenge-problems/problem-of-the-week"}>
        {weekly ? "Explore the Problem of the Month" : "Explore the Problem of the Week"}
      </Link>
    </header>
  );
}

export function DiscordPanel() {
  return (
    <aside className={styles.discordPanel} aria-labelledby="discord-heading">
      <div>
        <h2 id="discord-heading">Join the MA4G Discord</h2>
        <p>Discuss problems and submit your weekly answers. Everyone is encouraged to participate.</p>
        <a className={styles.primaryButton} href={discordUrl} target="_blank" rel="noopener noreferrer">Join Discord</a>
      </div>
      <div className={styles.qr}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/challenge-problems/discord.png" alt="QR code for the MA4G Discord server" width={132} height={132} />
        <span>Scan to join</span>
      </div>
    </aside>
  );
}

function ProblemBody({ problem, submissionUrl }: { problem: ChallengeProblem; submissionUrl?: string }) {
  return (
    <div className={styles.problemBody}>
      {problem.body.map((line, i) => <p key={i}><MathText text={line} /></p>)}
      {!!problem.clues?.length && (
        <ol className={styles.clues}>
          {problem.clues.map((line, i) => <li key={i}><MathText text={line} /></li>)}
        </ol>
      )}
      {submissionUrl && (
        <a className={styles.primaryButton} href={submissionUrl} target="_blank" rel="noopener noreferrer">Submit your solution</a>
      )}
      {!!problem.hints?.length && (
        <div className={styles.hints}>
          <h4>Hints</h4>
          {problem.hints.map((hint, i) => (
            <details className={styles.hint} key={i}>
              <summary>Hint {i + 1}</summary>
              <div className={styles.hintText}><MathText text={hint} /></div>
            </details>
          ))}
        </div>
      )}
      {!!problem.resources?.length && (
        <div className={styles.resources}>
          <h4>Resources</h4>
          <ul>
            {problem.resources.map((r) => (
              <li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer">{r.label}</a></li>
            ))}
          </ul>
        </div>
      )}
      {problem.solutionUrl && (
        <a className={styles.solutionLink} href={problem.solutionUrl} target="_blank" rel="noopener noreferrer">
          {problem.solutionUrl.endsWith(".pdf") ? "View solution (PDF)" : "View solution"}
        </a>
      )}
      {problem.solutionNote && <p className={styles.solutionNote}>{problem.solutionNote}</p>}
    </div>
  );
}

export function LatestProblem({
  problem,
  submissionUrl,
}: {
  problem: ChallengeProblem;
  submissionUrl?: string;
}) {
  return (
    <section className={styles.latest} aria-labelledby="latest-heading">
      <h2 id="latest-heading">Latest problem</h2>
      <article className={styles.featured}>
        <div className={styles.featuredHeader}>
          <h3>{problem.period}</h3>
          <p>Written by {problem.author}</p>
        </div>
        <ProblemBody problem={problem} submissionUrl={submissionUrl} />
      </article>
    </section>
  );
}

export function ProblemArchive({ problems }: { problems: ChallengeProblem[] }) {
  return (
    <section className={styles.archive} id="archive" aria-labelledby="archive-heading">
      <div className={styles.archiveHeader}>
        <h2 id="archive-heading">Past problems</h2>
        <span>{problems.length} archived {problems.length === 1 ? "problem" : "problems"}</span>
      </div>
      <details className={styles.jumpList}>
        <summary>Jump to a problem</summary>
        <ul>
          {problems.map((problem) => <li key={problem.id}><a href={`#problem-${problem.id}`}>{problem.period}</a></li>)}
        </ul>
      </details>
      <div className={styles.archiveList}>
        {problems.map((problem) => (
          <article key={problem.id} className={styles.archived} id={`problem-${problem.id}`}>
            <div className={styles.archiveMeta}>
              <h3>{problem.period}</h3>
              <p>Written by {problem.author}</p>
            </div>
            <ProblemBody problem={problem} />
          </article>
        ))}
      </div>
      {!problems.length && <p>No past problems have been added yet.</p>}
    </section>
  );
}

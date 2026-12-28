import type { Metadata } from "next";
import { ChallengeHeader, LatestProblem, ProblemArchive } from "@/components/challenge-problems/ChallengeProblems";
import { monthlyProblems, newestFirst, openMonthlyProblemId } from "@/data/challenge-problems";

export const metadata: Metadata = { title: "Problem of the Month" };

// Owner: Eileen. Submission is shown only for the latest and explicitly open problem.
export default function ProblemOfTheMonthPage() {
  const [latest, ...archive] = newestFirst(monthlyProblems);
  return (
    <>
      <ChallengeHeader kind="month" />
      {latest ? <LatestProblem problem={latest} submissionUrl={latest.id === openMonthlyProblemId ? latest.submissionUrl : undefined} /> : <p>Check back for our next monthly problem.</p>}
      <ProblemArchive problems={archive} />
    </>
  );
}

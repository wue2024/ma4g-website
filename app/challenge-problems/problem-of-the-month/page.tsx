import type { Metadata } from "next";

export const metadata: Metadata = { title: "Problem of the Month" };

// Owner: Eileen
// TODO:
// - All problems on this page, most recent first
// - Submission link on the current problem only
// - Hints that open and close on click
// - Equations written in LaTeX
// - Old page: https://www.mathandai4girls.org/potm
export default function ProblemOfTheMonthPage() {
  return (
    <>
      <h1>Problem of the Month</h1>
    </>
  );
}

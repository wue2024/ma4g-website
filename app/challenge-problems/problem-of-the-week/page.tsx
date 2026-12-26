import type { Metadata } from "next";

export const metadata: Metadata = { title: "Problem of the Week" };

// Owner: Eileen
// TODO:
// - All problems on this page, most recent first
// - Discord link and QR code
// - Equations written in LaTeX
// - Old page: https://www.mathandai4girls.org/problem-of-the-week
export default function ProblemOfTheWeekPage() {
  return (
    <>
      <h1>Problem of the Week</h1>
    </>
  );
}

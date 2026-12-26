import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contests } from "@/data/contests";

type Props = { params: Promise<{ year: string }> };

// Years that are not in data/contests.ts show the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return contests.map((contest) => ({ year: String(contest.year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  return { title: `${year} Contest` };
}

// Owner: Eileen
// One layout for every contest year. The content for each year goes in data/contests.ts.
// TODO:
// - Competition video (embedded)
// - All winners
// - Special thanks
// - Additional links (leave out competition rules and FAQ)
// - Old pages: https://www.mathandai4girls.org/2023 (2026 is at /copy-of-2025)
export default async function ContestYearPage({ params }: Props) {
  const { year } = await params;
  const contest = contests.find((item) => String(item.year) === year);
  if (!contest) notFound();

  return (
    <>
      <h1>{contest.year} Contest</h1>
    </>
  );
}

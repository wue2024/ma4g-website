import type { Metadata } from "next";
import Link from "next/link";
import TeamGroup from "@/components/team-group/TeamGroup";
import { leadership, teams } from "@/data/roster";

export const metadata: Metadata = { title: "Our Team" };

// Owner: Thanishkka
// To change who is on this page, see docs/updating-the-team.md.
export default function OurTeamPage() {
  return (
    <>
      <h1>Our Team</h1>
      {leadership.map((group) => (
        <TeamGroup key={group.title} group={group} large />
      ))}
      {teams.map((group) => (
        <TeamGroup key={group.title} group={group} />
      ))}
      <Link href="/about/alumni">MA4G Alumni</Link>
    </>
  );
}

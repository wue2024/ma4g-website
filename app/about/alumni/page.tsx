import type { Metadata } from "next";
import TeamGroup from "@/components/team-group/TeamGroup";
import { alumni } from "@/data/roster";

export const metadata: Metadata = { title: "Alumni" };

// Owner: Thanishkka
// To change who is on this page, see docs/updating-the-team.md.
// TODO:
// - Add past leadership and team members to data/people.ts and data/roster.ts
// - Old page: https://www.mathandai4girls.org/alumni
export default function AlumniPage() {
  return (
    <>
      <h1>Alumni</h1>
      {alumni.map((group) => (
        <TeamGroup key={group.title} group={group} />
      ))}
    </>
  );
}

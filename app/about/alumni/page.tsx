import type { Metadata } from "next";
import TeamGroup from "@/components/team-group/TeamGroup";
import { formerPresidents, formerTeamLeads } from "@/data/roster";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Alumni" };

// Owner: Thanishkka
// To change who is on this page, see docs/updating-the-team.md.
export default function AlumniPage() {
  return (
    <>
      <h1>Alumni</h1>
      <TeamGroup group={formerPresidents} hideBios />
      <section className={styles.leads}>
        <h2>Former Team Leads</h2>
        {formerTeamLeads.map((group) => (
          <TeamGroup key={group.title} group={group} hideBios heading="h3" />
        ))}
      </section>
    </>
  );
}

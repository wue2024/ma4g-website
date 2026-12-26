import type { Metadata } from "next";
import Link from "next/link";
import BioCard from "@/components/bio-card/BioCard";
import { leadership, teams } from "@/data/team";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Our Team" };

// Owner: Thanishkka
// To add, edit or remove people, edit data/team.ts.
export default function OurTeamPage() {
  return (
    <>
      <h1>Our Team</h1>

      {leadership.map((group) => (
        <section key={group.title} className={styles.section}>
          <h2>{group.title}</h2>
          <div className={styles.leaders}>
            {group.members.map((person) => (
              <BioCard key={person.name} {...person} large />
            ))}
          </div>
        </section>
      ))}

      {teams.map((team) => (
        <section key={team.title} className={styles.section}>
          <h2>{team.title}</h2>
          <div className={styles.members}>
            {team.members.map((person) => (
              <BioCard key={person.name} {...person} />
            ))}
          </div>
        </section>
      ))}

      <p className={styles.section}>
        <Link href="/about/alumni">MA4G Alumni</Link>
      </p>
    </>
  );
}

import type { Metadata } from "next";
import SponsorGrid from "@/components/sponsors/SponsorGrid";
import { currentSponsors, pastSponsors } from "@/data/sponsors";
import styles from "@/components/sponsors/Sponsors.module.css";

export const metadata: Metadata = { title: "Sponsors" };

// Owner: Eileen. Sponsor names, logos and descriptions are shared in data/sponsors.ts.
export default function SponsorsPage() {
  return (
    <>
      <header className={styles.header}>
        <h1>Sponsors and Partners</h1>
        <p>Thank you to our current and past sponsors and partners for supporting the Math and AI 4 Girls competition and encouraging the next generation of problem solvers.</p>
      </header>
      <section className={styles.section} aria-labelledby="current-sponsors">
        <h2 id="current-sponsors">Current sponsors</h2>
        <SponsorGrid sponsors={currentSponsors} />
      </section>
      <section className={styles.section} aria-labelledby="past-sponsors">
        <h2 id="past-sponsors">Past sponsors and partners</h2>
        <SponsorGrid sponsors={pastSponsors} />
      </section>
      <section className={styles.contact} aria-labelledby="sponsor-contact">
        <div>
          <h2 id="sponsor-contact">Interested in sponsoring MA4G?</h2>
          <p>Reach out to our team to learn how you can support the competition.</p>
        </div>
        <a className={styles.contactButton} href="mailto:mathandai4girls@yahoo.com">Contact us</a>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import SponsorGrid from "@/components/sponsors/SponsorGrid";
import { currentSponsors } from "@/data/sponsors";
import styles from "@/components/sponsors/Sponsors.module.css";

export const metadata: Metadata = { title: "Current Sponsors" };

// Owner: Eileen. Logo-only page for the 2026 sponsors.
export default function CurrentSponsorsPage() {
  return (
    <>
      <header className={styles.header}>
        <h1>Current Sponsors</h1>
      </header>
      <SponsorGrid sponsors={currentSponsors} logosOnly />
    </>
  );
}
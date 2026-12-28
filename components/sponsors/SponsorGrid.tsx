import type { Sponsor } from "@/data/sponsors";
import styles from "./Sponsors.module.css";

export default function SponsorGrid({
  sponsors,
  logosOnly = false,
}: {
  sponsors: Sponsor[];
  logosOnly?: boolean;
}) {
  return (
    <ul className={logosOnly ? styles.logoGrid : styles.detailGrid}>
      {sponsors.map((sponsor) => (
        <li key={sponsor.name} className={logosOnly ? styles.logoTile : styles.sponsorCard}>
          <div className={styles.logo}>
            {/* Official brand assets have different native aspect ratios. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sponsor.logo} alt={sponsor.name} decoding="async" />
          </div>
          {!logosOnly && (
            <div className={styles.sponsorText}>
              <h3>{sponsor.name}</h3>
              <p>{sponsor.description}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

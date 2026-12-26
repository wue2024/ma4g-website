import type { Metadata } from "next";
import { stats, studies } from "@/data/research";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Why MA4G?" };

// Owner: Thanishkka
// To update the numbers and studies, edit data/research.ts.
export default function WhyMA4GPage() {
  return (
    <>
      <h1>Why MA4G?</h1>

      <section className={styles.section}>
        <h2>Our Mission</h2>
        <p className={styles.mission}>
          We strive to help girls achieve success at the highest levels in math and AI,
          offering access to resources that can help them on their math and/or AI journey.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Women in STEM</h2>
        <ul className={styles.stats}>
          {stats.map(({ value, text, source }) => (
            <li key={text} className={styles.stat}>
              <p>
                <strong className={styles.value}>{value}</strong> {text}
              </p>
              <a href={source.url}>
                {source.name}, {source.year}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Research</h2>
        <div className={styles.studies}>
          {studies.map(({ title, text, source }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href={source.url}>
                {source.name}, {source.year}
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

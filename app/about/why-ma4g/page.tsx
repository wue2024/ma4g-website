import type { Metadata } from "next";
import Image from "next/image";
import GapChart from "@/components/charts/GapChart";
import ScoreLineChart from "@/components/charts/ScoreLineChart";
import { graphImages, stats, studies } from "@/data/research";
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
        <div className={`${styles.columns} ${styles.graphImages}`}>
          {graphImages.map(({ file, width, height, alt, caption, source, license }) => (
            <figure key={file} className={styles.graphImage}>
              {/* Opens the full-size graph, which helps on phones. */}
              <a href={`/images/why-ma4g/${file}`}>
                <Image
                  src={`/images/why-ma4g/${file}`}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="(min-width: 60rem) 34rem, 100vw"
                />
              </a>
              <figcaption>
                {caption}
                <span className={styles.credit}>
                  <a href={source.url}>
                    {source.name}, {source.year}
                  </a>
                  {license && (
                    <>
                      {" "}
                      (<a href={license.url}>{license.name}</a>)
                    </>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Research</h2>
        <div className={styles.studies}>
          {studies.map(({ title, text, source, scoreCharts, gapChart }) => (
            <article key={title} className={styles.study}>
              <div className={styles.columns}>
                <div>
                  <h3>{title}</h3>
                  <a href={source.url}>
                    {source.name}, {source.year}
                  </a>
                </div>
                <p>{text}</p>
              </div>
              {gapChart && <GapChart {...gapChart} />}
              {scoreCharts && (
                <div className={styles.columns}>
                  {scoreCharts.map((chart) => (
                    <ScoreLineChart key={chart.title} {...chart} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

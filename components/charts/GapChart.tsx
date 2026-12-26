import type { GapChartData } from "@/data/research";
import styles from "./charts.module.css";

// Shows who was ahead and by how much. Girls' leads go left of the center line
// in pink, and boys' leads go right in purple.
export default function GapChart({ title, points, note }: GapChartData) {
  const values = points.map((point) => point.boysAhead);
  const min = Math.min(0, ...values);
  const range = Math.max(0, ...values) - min;
  const percent = (value: number) => `${(value / range) * 100}%`;

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>{title}</figcaption>
      <dl className={styles.gaps}>
        {points.map(({ label, boysAhead }) => {
          const girlsLead = boysAhead < 0;
          return (
            <div key={label} className={girlsLead ? styles.girls : styles.boys}>
              <dt>{label}</dt>
              <dd className={styles.lead}>
                {boysAhead === 0 ? (
                  "Even"
                ) : (
                  <>
                    {girlsLead ? "Girls" : "Boys"} ahead by <strong>{Math.abs(boysAhead)}</strong>
                  </>
                )}
              </dd>
              <dd className={styles.track} aria-hidden="true">
                <span className={styles.zero} style={{ left: percent(-min) }} />
                <span
                  className={styles.stem}
                  style={{
                    left: percent(Math.min(boysAhead, 0) - min),
                    width: percent(Math.abs(boysAhead)),
                  }}
                />
                <span className={styles.gapDot} style={{ left: percent(boysAhead - min) }} />
              </dd>
            </div>
          );
        })}
      </dl>
      {note && <p className={styles.note}>{note}</p>}
    </figure>
  );
}

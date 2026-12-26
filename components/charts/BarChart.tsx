import type { BarChartData } from "@/data/research";
import styles from "./charts.module.css";

// Horizontal bars. Every value is printed, and bars below zero go left.
export default function BarChart({ title, bars }: BarChartData) {
  const values = bars.map((bar) => bar.value);
  const min = Math.min(0, ...values);
  const range = Math.max(0, ...values) - min;
  const percent = (value: number) => `${(value / range) * 100}%`;

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>{title}</figcaption>
      <dl className={styles.bars}>
        {bars.map(({ label, value }) => (
          <div key={label} className={styles.barRow}>
            <dt>{label}</dt>
            <dd className={styles.track}>
              <span className={styles.zero} style={{ left: percent(-min) }} />
              <span
                className={styles.bar}
                style={{
                  left: percent(Math.min(value, 0) - min),
                  width: percent(Math.abs(value)),
                }}
              />
              <span className={styles.barValue} style={{ left: percent(Math.max(value, 0) - min) }}>
                {String(value).replace("-", "\u2212")}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

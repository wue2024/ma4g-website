"use client";

import { useState } from "react";
import type { ScoreChart } from "@/data/research";
import styles from "./charts.module.css";

// Sizes are in SVG units; the graph scales to fit its column.
const WIDTH = 400;
const HEIGHT = 250;
const PLOT = { left: 34, right: 324, top: 12, bottom: 216 };
// The same scale on every graph, so they can be compared.
const SCORES = { min: 460, max: 560, step: 20 };

const SERIES = [
  { key: "boys", label: "Boys", className: styles.boys },
  { key: "girls", label: "Girls", className: styles.girls },
] as const;

export default function ScoreLineChart({ title, points, note }: ScoreChart) {
  const [active, setActive] = useState<number | null>(null);
  const first = points[0].year;
  const last = points[points.length - 1];

  const x = (year: number) =>
    PLOT.left + 8 + ((year - first) / (last.year - first)) * (PLOT.right - PLOT.left - 16);
  const y = (score: number) =>
    PLOT.bottom -
    ((score - SCORES.min) / (SCORES.max - SCORES.min)) * (PLOT.bottom - PLOT.top);

  const ticks: number[] = [];
  for (let score = SCORES.min; score <= SCORES.max; score += SCORES.step) ticks.push(score);

  // Picks the year closest to the pointer.
  function handlePointerMove(event: React.PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const pointer = ((event.clientX - box.left) / box.width) * WIDTH;
    let nearest = 0;
    points.forEach((point, i) => {
      if (Math.abs(x(point.year) - pointer) < Math.abs(x(points[nearest].year) - pointer)) {
        nearest = i;
      }
    });
    setActive(nearest);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const current = active ?? points.length - 1;
    setActive(Math.min(points.length - 1, Math.max(0, current + step)));
  }

  const shown = active === null ? last : points[active];

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>{title}</figcaption>
      <p className={styles.readout} aria-live="polite">
        {shown.year}: boys <strong>{shown.boys}</strong>, girls <strong>{shown.girls}</strong>
      </p>

      <svg
        className={styles.svg}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Line graph of ${title.toLowerCase()} for girls and boys, ${first} to ${last.year}. Use the left and right arrow keys to read each year.`}
        tabIndex={0}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={() => setActive(null)}
        onKeyDown={handleKeyDown}
        onBlur={() => setActive(null)}
      >
        {ticks.map((score) => (
          <g key={score}>
            <line className={styles.grid} x1={PLOT.left} x2={PLOT.right} y1={y(score)} y2={y(score)} />
            <text className={styles.axis} x={PLOT.left - 6} y={y(score)} dy="0.35em" textAnchor="end">
              {score}
            </text>
          </g>
        ))}
        {points.map(({ year }) => (
          <text key={year} className={styles.axis} x={x(year)} y={PLOT.bottom + 20} textAnchor="middle">
            {year}
          </text>
        ))}

        {active !== null && (
          <line
            className={styles.crosshair}
            x1={x(shown.year)}
            x2={x(shown.year)}
            y1={PLOT.top}
            y2={PLOT.bottom}
          />
        )}

        {SERIES.map(({ key, label, className }) => (
          <g key={key} className={className}>
            <polyline
              className={styles.line}
              points={points.map((point) => `${x(point.year)},${y(point[key])}`).join(" ")}
            />
            <circle className={styles.dot} cx={x(shown.year)} cy={y(shown[key])} r={5} />
            <text className={styles.endLabel} x={PLOT.right + 4} y={y(last[key])} dy="0.35em">
              {label} {last[key]}
            </text>
          </g>
        ))}
      </svg>

      <details className={styles.details}>
        <summary>See the numbers</summary>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Girls</th>
              <th scope="col">Boys</th>
            </tr>
          </thead>
          <tbody>
            {points.map(({ year, girls, boys }) => (
              <tr key={year}>
                <th scope="row">{year}</th>
                <td>{girls}</td>
                <td>{boys}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      {note && <p className={styles.note}>{note}</p>}
    </figure>
  );
}

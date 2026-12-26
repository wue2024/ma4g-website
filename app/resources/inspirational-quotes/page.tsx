import type { Metadata } from "next";
import { quotes } from "@/data/resources/quotes";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Inspirational Quotes" };

// Owner: Thanishkka
// To change the quotes, edit data/resources/quotes.ts.
export default function InspirationalQuotesPage() {
  return (
    <>
      <h1>Inspirational Quotes</h1>
      <div className={styles.quotes}>
        {quotes.map(({ text, name, about, source }) => (
          <figure key={name}>
            <blockquote cite={source.url}>“{text}”</blockquote>
            <figcaption>
              <strong>{name}</strong>
              <span>{about}</span>
              <a href={source.url}>{source.name}</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

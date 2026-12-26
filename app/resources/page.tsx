import type { Metadata } from "next";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { calendarYear, competitions } from "@/data/resources/calendar";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Additional Resources" };

// The same pages as the navbar dropdown.
const pages = navigation.find(({ href }) => href === "/resources")?.children ?? [];

// Owner: Thanishkka
// To change the calendar, edit data/resources/calendar.ts.
export default function ResourcesPage() {
  return (
    <>
      <h1>Additional Resources</h1>
      <ul className={styles.pages}>
        {pages.map(({ label, href }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>

      <section className={styles.calendar}>
        <h2>{calendarYear} Math Competitions</h2>
        <p>
          The {calendarYear} MA4G competition will be announced this winter. Join our{" "}
          <Link href="/newsletter">newsletter</Link> to hear about it first.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Competition</th>
              <th scope="col">Who can enter</th>
            </tr>
          </thead>
          <tbody>
            {competitions.map(({ date, name, url, who }) => (
              <tr key={name}>
                <td>{date}</td>
                <th scope="row">
                  <a href={url}>{name}</a>
                </th>
                <td>{who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

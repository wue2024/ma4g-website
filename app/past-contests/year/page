import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { contests, type AwardGroup, type ContestLink } from "@/data/contests";
import styles from "./page.module.css";

type Props = { params: Promise<{ year: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return contests.map((contest) => ({ year: String(contest.year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  return {
    title: `${year} Contest`,
    description: `Award recipients and competition materials from the ${year} Math and AI 4 Girls contest.`,
  };
}

function RecipientList({ group, compact = false }: { group: AwardGroup; compact?: boolean }) {
  return (
    <ul className={`${styles.recipients}${compact ? ` ${styles.compact}` : ""}`}>
      {group.recipients.map(({ name, detail, place }) => (
        <li key={name} className={place != null ? styles.rankedRecipient : styles.recipient}>
          {place != null && <span className={styles.place} aria-label={`Place ${place}`}>{place}</span>}
          <span className={styles.person}>
            <span className={styles.name}>{name}</span>
            {detail && <span className={styles.detail}>{detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ResourceLink({ link }: { link: ContestLink }) {
  const { label, href, unavailable } = link;
  if (unavailable) {
    return (
      <div className={styles.unavailableResource}>
        <span>{label}</span>
        <span className={styles.fileType}>Currently unavailable</span>
      </div>
    );
  }
  const type = href.endsWith(".pdf") ? "PDF" : href.endsWith(".pptx") ? "PowerPoint" : undefined;
  return (
    <a
      className={styles.resourceLink}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{label}</span>
      {type && <span className={styles.fileType}>{type}</span>}
    </a>
  );
}

// Owner: Eileen
// One shared layout for all years. Edit data/contests.ts to update the results.
export default async function ContestYearPage({ params }: Props) {
  const { year } = await params;
  const contest = contests.find((item) => String(item.year) === year);
  if (!contest) notFound();

  const presentation = contest.links.find((link) => link.label === "Award ceremony presentation" && !link.unavailable);
  const videoUrl = contest.youtubeId
    ? `https://www.youtube.com/watch?v=${contest.youtubeId}`
    : undefined;

  return (
    <article className={styles.archive}>
      <header className={styles.header}>
        <Link href="/past-contests" className={styles.back}>All past contests</Link>
        <h1>{contest.year} Competition Results</h1>
        <nav aria-label="Contest years" className={styles.yearNav}>
          <ul>
            {contests.map((item) => (
              <li key={item.year}>
                <Link
                  href={`/past-contests/${item.year}`}
                  aria-current={contest.year === item.year ? "page" : undefined}
                >
                  {item.year}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className={styles.section} aria-labelledby="ceremony-heading">
        <h2 id="ceremony-heading">Award Ceremony</h2>
        {contest.youtubeId ? (
          <div className={styles.ceremony}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${contest.youtubeId}`}
              title={`${contest.year} Math and AI 4 Girls award ceremony`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <p><a href={videoUrl} target="_blank" rel="noopener noreferrer">Watch the ceremony on YouTube</a></p>
          </div>
        ) : (
          <div className={styles.notice}>
            <p>A recording of this award ceremony is not currently available.</p>
            {presentation && (
              <a href={presentation.href} target="_blank" rel="noopener noreferrer">View the award ceremony presentation</a>
            )}
          </div>
        )}
      </section>

      <section className={styles.section} aria-labelledby="recipients-heading">
        <h2 id="recipients-heading">Award Recipients</h2>
        <div className={styles.resultGrid}>
          {contest.groups.map((group) => (
            <section key={group.title} className={styles.resultGroup}>
              <h3>{group.title}</h3>
              <RecipientList group={group} />
            </section>
          ))}
        </div>

        <section className={styles.mentions}>
          <h3>{contest.honorableMentions.title}</h3>
          <RecipientList group={contest.honorableMentions} compact />
        </section>

        <section className={styles.awards}>
          <h3>Special Awards</h3>
          <div className={styles.awardGrid}>
            {contest.specialAwards.map((group) => (
              <section key={group.title} className={styles.award}>
                <h4>{group.title}</h4>
                {group.description && <p>{group.description}</p>}
                <RecipientList group={group} />
              </section>
            ))}
          </div>
        </section>
      </section>

      <section className={styles.section} aria-labelledby="thanks-heading">
        <h2 id="thanks-heading">Special Thanks</h2>
        {contest.acknowledgments.length > 0 ? (
          <dl className={styles.thanksGrid}>
            {contest.acknowledgments.map(({ label, names }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{names}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>Thank you to everyone who participated in and supported the {contest.year} competition.</p>
        )}
      </section>

      <section className={styles.section} aria-labelledby="links-heading">
        <h2 id="links-heading">Additional Links</h2>
        <ul className={styles.resourceGrid}>
          {contest.links.map((link) => (
            <li key={link.href}><ResourceLink link={link} /></li>
          ))}
        </ul>
      </section>
    </article>
  );
}

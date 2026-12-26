"use client";

import Image from "next/image";
import { useState } from "react";
import type { Person } from "@/data/people";
import styles from "./BioCard.module.css";

// Bios longer than this many characters get a "Read more" button.
const LONG_BIO = 160;

type Props = Person & {
  name: string;
  role?: string;
  // A full-width card with a bigger photo and the whole bio showing.
  large?: boolean;
};

export default function BioCard({ name, role, photo, bio, large = false }: Props) {
  const [expanded, setExpanded] = useState(false);
  const collapsible = !large && bio !== undefined && bio.length > LONG_BIO;
  const photoSize = large ? 192 : 112;

  return (
    <article className={`${styles.card} ${large ? styles.large : ""} ${bio ? "" : styles.noBio}`}>
      {photo ? (
        <Image
          className={styles.photo}
          src={`/images/team/${photo}`}
          alt={`Photo of ${name}`}
          width={photoSize}
          height={photoSize}
        />
      ) : (
        <div className={`${styles.photo} ${styles.noPhoto}`} aria-hidden="true">
          {name[0]}
        </div>
      )}
      <div className={styles.heading}>
        <h3>{name}</h3>
        {role && <p>{role}</p>}
      </div>
      {bio && (
        <div className={styles.about}>
          <p className={`${styles.bio} ${collapsible && !expanded ? styles.clamped : ""}`}>
            {bio}
          </p>
          {collapsible && (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={expanded}
              aria-label={`${expanded ? "Read less" : "Read more"} about ${name}`}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Read less" : "Read more"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}

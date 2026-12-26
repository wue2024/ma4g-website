import type { Metadata } from "next";
import Image from "next/image";
import { gameGroups } from "@/data/resources/games";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Math Games and Fun" };

// Owner: Thanishkka
// To change the games, edit data/resources/games.ts.
export default function MathGamesPage() {
  return (
    <>
      <h1>Math Games and Fun</h1>

      <section className={styles.why}>
        <h2>Why Play Games?</h2>
        <div className={styles.columns}>
          <p>
            Card games are very common at both math competitions and math/AI summer camps. I have
            discovered that other math and AI students are also huge enthusiasts for card games,
            board games, and brain teasers. Name any obscure game and someone in a group of advanced
            STEM students will have played it. It can be a fun way to relax at STEM camps, events and
            competitions, and it is also a great ice breaker.
          </p>
          <p>
            Playing a new card game is a chance to explore a new logical construct, and to take risks
            in exploring what winning strategies might be. I have played the card game SET for over a
            decade yet recently learned an entirely new and collaborative way to play while attending
            &quot;Game Night&quot; at Math Prize for Girls at MIT.
          </p>
          <p>Here are some of my favorite games, (very loosely) grouped by age.</p>
        </div>
      </section>

      {gameGroups.map(({ title, games }) => (
        <section key={title} className={styles.section}>
          <h2>{title}</h2>
          <ul className={styles.games}>
            {games.map(({ name, image, text, url }) => (
              <li key={name}>
                <Image
                  src={`/images/resources/games/${image}`}
                  alt=""
                  width={480}
                  height={480}
                  sizes="(min-width: 48rem) 14rem, 50vw"
                />
                <h3>{url ? <a href={url}>{name}</a> : name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

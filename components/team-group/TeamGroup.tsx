import { readdirSync } from "node:fs";
import BioCard from "@/components/bio-card/BioCard";
import { people, type Person, type PersonName } from "@/data/people";
import type { Group } from "@/data/roster";
import styles from "./TeamGroup.module.css";

// Finds someone's bio and photo. Stops with a clear message if something is
// missing, so a mistake never reaches the live site.
function getPerson(name: PersonName, photo?: string): Person {
  const found: Person | undefined = people[name];
  if (!found) {
    throw new Error(
      `"${name}" is in data/roster.ts but not in data/people.ts. Check the spelling, or add their bio.`,
    );
  }
  const person = { ...found, photo: photo ?? found.photo };
  // Compares exact names, because capital letters matter once the site is online.
  if (person.photo && !readdirSync("public/images/team").includes(person.photo)) {
    throw new Error(
      `The photo "${person.photo}" for ${name} is not in public/images/team/. Check the file name, including capital letters.`,
    );
  }
  return person;
}

type Props = {
  group: Group;
  // Shows full-width cards with whole bios.
  large?: boolean;
  // Shows only the photo, name and role.
  hideBios?: boolean;
  // Use "h3" when the group sits under another heading.
  heading?: "h2" | "h3";
};

// A heading and a bio card for each person in a group from data/roster.ts.
export default function TeamGroup({
  group,
  large = false,
  hideBios = false,
  heading: Heading = "h2",
}: Props) {
  if (group.members.length === 0) return null;

  return (
    <section className={styles.group}>
      <Heading>{group.title}</Heading>
      <div className={large ? styles.large : hideBios ? styles.compact : styles.members}>
        {group.members.map(({ name, role, photo: otherPhoto }) => {
          const { photo, bio } = getPerson(name, otherPhoto);
          return (
            <BioCard
              key={name}
              name={name}
              role={role}
              large={large}
              photo={photo}
              bio={hideBios ? undefined : bio}
            />
          );
        })}
      </div>
    </section>
  );
}

import { readdirSync } from "node:fs";
import BioCard from "@/components/bio-card/BioCard";
import { people, type Person, type PersonName } from "@/data/people";
import type { Group } from "@/data/roster";
import styles from "./TeamGroup.module.css";

// Finds someone's bio and photo. Stops with a clear message if something is
// missing, so a mistake never reaches the live site.
function getPerson(name: PersonName): Person {
  const person: Person | undefined = people[name];
  if (!person) {
    throw new Error(
      `"${name}" is in data/roster.ts but not in data/people.ts. Check the spelling, or add their bio.`,
    );
  }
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
};

// A heading and a bio card for each person in a group from data/roster.ts.
export default function TeamGroup({ group, large = false }: Props) {
  if (group.members.length === 0) return null;

  return (
    <section className={styles.group}>
      <h2>{group.title}</h2>
      <div className={large ? styles.large : styles.members}>
        {group.members.map(({ name, role }) => (
          <BioCard key={name} name={name} role={role} large={large} {...getPerson(name)} />
        ))}
      </div>
    </section>
  );
}

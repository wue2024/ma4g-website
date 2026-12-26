import styles from "./ResourceGroups.module.css";

export type Resource = {
  name: string;
  url: string;
  text: string;
  // Short facts, such as ages, place and dates.
  details?: string[];
};

export type ResourceGroup = {
  title: string;
  items: Resource[];
};

// Headed sections of cards, used for summer programs and online resources.
export default function ResourceGroups({ groups }: { groups: ResourceGroup[] }) {
  return groups.map(({ title, items }) => (
    <section key={title} className={styles.section}>
      <h2>{title}</h2>
      <ul className={styles.grid}>
        {items.map(({ name, url, text, details }) => (
          <li key={name} className={styles.card}>
            <h3>
              <a href={url}>{name}</a>
            </h3>
            <p>{text}</p>
            {details && (
              <ul className={styles.details}>
                {details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  ));
}

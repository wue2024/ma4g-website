import { readFile } from "node:fs/promises";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "@/components/newsletter-signup/NewsletterSignup";
import { newsletters } from "@/data/newsletters";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Newsletter" };

// The first paragraph of a newsletter, without its link and formatting marks.
function getOpening(text: string) {
  return text
    .split("\n\n")[0]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*/g, "");
}

// Owner: Thanishkka
// To add a newsletter, see "Post a newsletter" in the README.
// TODO:
// - Connect the sign-up form (components/newsletter-signup/subscribe.ts)
// - Sign-up popup, and the form at the bottom of every page
export default async function NewsletterPage() {
  const posts = await Promise.all(
    newsletters.map(async (newsletter) => ({
      ...newsletter,
      opening: getOpening(await readFile(`data/newsletters/${newsletter.slug}.md`, "utf8")),
    })),
  );

  return (
    <>
      <h1>Newsletter</h1>
      <NewsletterSignup />
      <section className={styles.posts}>
        <h2>All newsletters</h2>
        {posts.map(({ slug, title, image, opening }) => (
          <article key={slug} className={styles.post}>
            {image && (
              <Image src={`/images/newsletter/${image}`} alt="" width={600} height={400} />
            )}
            <div>
              <h3>
                <Link href={`/newsletter/${slug}`}>{title}</Link>
              </h3>
              <p>{opening}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

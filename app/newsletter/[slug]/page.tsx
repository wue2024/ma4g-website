import { readFile } from "node:fs/promises";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { newsletters } from "@/data/newsletters";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

// Only the newsletters listed in data/newsletters.ts have a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return newsletters.map(({ slug }) => ({ slug }));
}

async function getNewsletter(params: Props["params"]) {
  const { slug } = await params;
  const newsletter = newsletters.find((item) => item.slug === slug);
  if (!newsletter) notFound();
  return newsletter;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title } = await getNewsletter(params);
  return { title };
}

export default async function NewsletterPostPage({ params }: Props) {
  const { slug, title } = await getNewsletter(params);
  const text = await readFile(`data/newsletters/${slug}.md`, "utf8");

  return (
    <article className={styles.post}>
      <h1>{title}</h1>
      {/* rehypeRaw allows fold-out sections, written with <details>. */}
      <Markdown rehypePlugins={[rehypeRaw]}>{text}</Markdown>
      <p>
        <Link href="/newsletter">Back to all newsletters</Link>
      </p>
    </article>
  );
}

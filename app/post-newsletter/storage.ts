import { readFile, writeFile } from "node:fs/promises";
import type { Newsletter } from "@/data/newsletters";

// Saves newsletters and pictures as files in this project.
// TODO: once the site is hosted, save them to GitHub instead. A hosted site can't
// change its own files, so for now posting only works on your own computer.

const listFile = "data/newsletters.json";

export function canSave() {
  return process.env.NODE_ENV === "development";
}

// "MA4G January 2027 Newsletter" becomes "january-2027".
function toFileName(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\b(ma4g|newsletter)\b/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

// Returns the end of the new page's address, or nothing if that newsletter already exists.
export async function saveNewsletter(title: string, text: string) {
  const list: Newsletter[] = JSON.parse(await readFile(listFile, "utf8"));
  const slug = toFileName(title) || "newsletter";
  if (list.some((item) => item.slug === slug)) return undefined;

  // The first picture is also shown in the list on the Newsletter page.
  const image = text.match(/\]\(\/images\/newsletter\/([\w.-]+)\)/)?.[1];
  await writeFile(`data/newsletters/${slug}.md`, `${text}\n`, { flag: "wx" });
  await writeFile(listFile, `${JSON.stringify([{ slug, title, image }, ...list], null, 2)}\n`);
  return slug;
}

export async function savePicture(description: string, picture: Buffer) {
  const name = `${toFileName(description) || "picture"}-${Date.now().toString(36)}.jpg`;
  await writeFile(`public/images/newsletter/${name}`, picture, { flag: "wx" });
  return `/images/newsletter/${name}`;
}

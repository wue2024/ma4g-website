import type { Metadata } from "next";
import Image from "next/image";
import { photos, videos } from "@/data/resources/videos";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Competition Video Blogs" };

// Owner: Thanishkka
// To change the videos and photos, edit data/resources/videos.ts.
export default function CompetitionVideosPage() {
  return (
    <>
      <h1>Competition Video Blogs</h1>
      <div className={styles.videos}>
        {videos.map(({ title, youtubeId }) => (
          <section key={youtubeId}>
            <h2>{title}</h2>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={`${title} video`}
              loading="lazy"
              allow="encrypted-media; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </section>
        ))}
      </div>

      <section className={styles.photos}>
        <h2>Photos</h2>
        <div className={styles.grid}>
          {photos.map(({ file, caption, alt }) => (
            <figure key={file}>
              <Image
                src={`/images/resources/competitions/${file}`}
                alt={alt}
                width={1200}
                height={900}
                sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 50vw, 100vw"
              />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import postStyles from "@/app/newsletter/[slug]/page.module.css";
import { publish, uploadPicture, type Post, type PostResult } from "./actions";
import { toSmallJpeg } from "./picture";
import styles from "./page.module.css";

type Props = {
  // What happens to emails: sent for real, saved as drafts in Kit, or not connected.
  emails: "send" | "draft" | "off";
};

const emptyPost: Post = { kind: "newsletter", title: "", text: "" };
const draftKey = "newsletter-draft";

const emailResults = {
  sent: "It's on its way to every subscriber.",
  draft: "No email was sent. It's saved as a draft in Kit.",
  "not-connected": "No email was sent, because Kit isn't connected yet.",
  failed:
    "The email may not have gone out. Check Broadcasts in Kit first, so nobody gets it twice. Then you can post it again as an email only.",
};

export default function PostForm({ emails }: Props) {
  const [post, setPost] = useState(emptyPost);
  const [step, setStep] = useState<"writing" | "checking" | "posting">("writing");
  const [result, setResult] = useState<PostResult>();
  const [isAddingPicture, setIsAddingPicture] = useState(false);
  const [pictureMessage, setPictureMessage] = useState("");
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Keep unfinished writing in this browser, in case the page is closed.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(draftKey);
      if (saved) setPost({ ...emptyPost, ...JSON.parse(saved) });
    } catch {
      // Nothing to bring back.
    }
  }, []);

  function change(changes: Partial<Post>) {
    const next = { ...post, ...changes };
    setPost(next);
    setStep("writing");
    try {
      localStorage.setItem(draftKey, JSON.stringify(next));
    } catch {
      // The browser doesn't allow saving, so the draft only lasts until the page closes.
    }
  }

  // Replaces the selected text. execCommand keeps Ctrl+Z working.
  function insert(text: string) {
    textRef.current?.focus();
    document.execCommand("insertText", false, text);
  }

  function getSelection() {
    const box = textRef.current;
    return box ? box.value.slice(box.selectionStart, box.selectionEnd) : "";
  }

  function wrap(mark: string, example: string) {
    const selected = getSelection();
    const words = selected.trim() || example;
    const spaceAfter = selected.trim() ? selected.slice(selected.trimEnd().length) : "";
    insert(`${mark}${words}${mark}${spaceAfter}`);
  }

  function startLines(mark: string, example: string) {
    const lines = (getSelection() || example).split("\n");
    insert(lines.map((line) => (line.trim() ? mark + line : line)).join("\n"));
  }

  function addLink() {
    const address = window.prompt("Paste the link:", "https://")?.trim();
    if (address) insert(`[${getSelection().trim() || "words to click"}](<${address}>)`);
  }

  async function addPicture(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const description = String(form.get("description")).replace(/[[\]\s]+/g, " ").trim();
    setPictureMessage("Adding the picture...");
    try {
      form.set("picture", await toSmallJpeg(form.get("picture") as File), "picture.jpg");
      const uploaded = await uploadPicture(form);
      if ("error" in uploaded) return setPictureMessage(uploaded.error);
      setIsAddingPicture(false);
      setPictureMessage("");
      insert(`\n\n![${description}](${uploaded.path})\n\n`);
    } catch {
      setPictureMessage("That picture didn't work. Try a different one.");
    }
  }

  async function handlePost() {
    setStep("posting");
    try {
      const posted = await publish(post);
      setResult(posted);
      if (!("error" in posted)) {
        if (posted.slug && posted.email === "failed") {
          // It's on the website already, so only the email is left to try again.
          change({ kind: "update" });
        } else if (posted.slug || posted.email === "sent" || posted.email === "draft") {
          setPost(emptyPost);
          localStorage.removeItem(draftKey);
        }
      }
    } catch {
      setResult({
        error: "Something went wrong. Check the Newsletter page and Kit before you try again.",
      });
    }
    setStep("writing");
  }

  const isNewsletter = post.kind === "newsletter";
  const emailPlan = {
    send: "It will be emailed to every subscriber. You can't undo this.",
    draft: "No email will be sent. It will be saved as a draft in Kit.",
    off: "No email will be sent, because Kit isn't connected yet.",
  }[emails];

  return (
    <div className={styles.columns}>
      <div className={styles.editor}>
        <fieldset className={styles.kinds}>
          <legend>What are you posting?</legend>
          <label>
            <input
              type="radio"
              name="kind"
              checked={isNewsletter}
              onChange={() => change({ kind: "newsletter" })}
            />
            Newsletter: on the website and by email
          </label>
          <label>
            <input
              type="radio"
              name="kind"
              checked={!isNewsletter}
              onChange={() => change({ kind: "update" })}
            />
            Competition update: by email only
          </label>
        </fieldset>

        <label htmlFor="title">{isNewsletter ? "Title" : "Email subject"}</label>
        <input
          id="title"
          value={post.title}
          maxLength={150}
          onChange={(event) => change({ title: event.target.value })}
        />

        <label htmlFor="text">Text</label>
        <div className={styles.tools}>
          <button type="button" onClick={() => startLines("## ", "Heading")}>Heading</button>
          <button type="button" onClick={() => wrap("**", "bold words")}>Bold</button>
          <button type="button" onClick={() => wrap("*", "italic words")}>Italic</button>
          <button type="button" onClick={() => startLines("- ", "List item")}>List</button>
          <button type="button" onClick={addLink}>Link</button>
          <button
            type="button"
            aria-expanded={isAddingPicture}
            onClick={() => setIsAddingPicture(!isAddingPicture)}
          >
            Picture
          </button>
        </div>
        {isAddingPicture && (
          <form className={styles.picture} onSubmit={addPicture}>
            <label htmlFor="picture">Picture</label>
            <input id="picture" name="picture" type="file" accept="image/*" required />
            <label htmlFor="description">Describe it for people who can&apos;t see it</label>
            <input id="description" name="description" maxLength={200} required />
            <button type="submit">Add picture</button>
            <p role="status" className={styles.message}>{pictureMessage}</p>
          </form>
        )}
        <textarea
          id="text"
          ref={textRef}
          value={post.text}
          aria-describedby="text-help"
          onChange={(event) => change({ text: event.target.value })}
        />
        <p id="text-help" className={styles.help}>
          Leave an empty line between paragraphs. Your writing is saved in this browser until you post it.
        </p>

        {step === "writing" ? (
          <button
            type="button"
            className={styles.main}
            disabled={!post.title.trim() || !post.text.trim()}
            onClick={() => {
              setResult(undefined);
              setStep("checking");
            }}
          >
            {isNewsletter ? "Post newsletter" : "Post update"}
          </button>
        ) : (
          <div className={styles.confirm} role="group" aria-label="Check before posting">
            <p>
              {isNewsletter && "It will go on the Newsletter page. "}
              {emailPlan}
            </p>
            <button
              type="button"
              className={styles.main}
              disabled={step === "posting"}
              onClick={handlePost}
            >
              {step === "posting" ? "Posting..." : "Yes, post it"}
            </button>
            <button type="button" disabled={step === "posting"} onClick={() => setStep("writing")}>
              Keep editing
            </button>
          </div>
        )}
        <div role="status" className={styles.message}>
          {result && "error" in result && <p>{result.error}</p>}
          {result && !("error" in result) && (
            <p>
              {result.slug && (
                <>
                  Your newsletter is posted. <Link href={`/newsletter/${result.slug}`}>See it</Link>.{" "}
                </>
              )}
              {emailResults[result.email]}
            </p>
          )}
        </div>
      </div>

      <section className={styles.preview} aria-label="Preview">
        <p className={styles.help}>Preview</p>
        <div className={postStyles.post}>
          <h1>{post.title || "Title"}</h1>
          <Markdown rehypePlugins={[rehypeRaw]}>{post.text}</Markdown>
        </div>
      </section>
    </div>
  );
}

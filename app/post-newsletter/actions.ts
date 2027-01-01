"use server";

import { redirect } from "next/navigation";
import { emailSubscribers, isKitConnected } from "@/lib/kit";
import { getNetwork, isUnderLimit, resetLimit } from "@/lib/limits";
import { endSession, isLoggedIn, startSession } from "./session";
import { canSave, saveNewsletter, savePicture } from "./storage";

// Anyone can call these without the page, so each one checks the login itself.

const loggedOut = "You've been logged out. Your writing is saved in this browser. Reload the page to log in again.";
const cannotSave = "Posting to the website isn't set up on the live site yet, so nothing was posted or emailed.";

export type Post = { kind: "newsletter" | "update"; title: string; text: string };

export type PostResult =
  | { error: string }
  | { slug?: string; email: "sent" | "draft" | "not-connected" | "failed" };

export async function logIn(_previous: string, form: FormData) {
  // After 5 wrong passwords from one network, even the right one has to wait.
  const limitName = `login:${await getNetwork()}`;
  if (!isUnderLimit(limitName, 5, 15)) return "Too many tries. Please wait 15 minutes.";

  if (await startSession(String(form.get("password") ?? ""))) {
    resetLimit(limitName);
    redirect("/post-newsletter");
  }
  // Slows down anyone trying lots of passwords.
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return "That password isn't right.";
}

export async function logOut() {
  await endSession();
  redirect("/post-newsletter");
}

async function email(title: string, text: string) {
  if (!isKitConnected()) return "not-connected";
  try {
    return await emailSubscribers(title, text);
  } catch (error) {
    console.error("Emailing subscribers failed:", error);
    return "failed";
  }
}

export async function publish(post: Post): Promise<PostResult> {
  if (!(await isLoggedIn())) return { error: loggedOut };

  const title = String(post.title).trim();
  const text = String(post.text).replace(/\r\n/g, "\n").trim();
  if (!title || !text) return { error: "Add a title and some text first." };
  if (title.length > 150) return { error: "That title is too long." };

  // An update is only emailed. A newsletter also gets its own page on the website.
  if (post.kind === "update") return { email: await email(title, text) };

  if (!canSave()) return { error: cannotSave };
  try {
    const slug = await saveNewsletter(title, text);
    if (!slug) {
      return { error: "There's already a newsletter with that title. Nothing was posted or emailed." };
    }
    return { slug, email: await email(title, text) };
  } catch (error) {
    console.error("Saving the newsletter failed:", error);
    return { error: "The newsletter couldn't be saved, so nothing was emailed. Please try again." };
  }
}

export async function uploadPicture(form: FormData): Promise<{ error: string } | { path: string }> {
  if (!(await isLoggedIn())) return { error: loggedOut };
  if (!canSave()) return { error: cannotSave };

  const file = form.get("picture");
  if (!(file instanceof File)) return { error: "Choose a picture first." };
  const picture = Buffer.from(await file.arrayBuffer());
  // The page turns every picture into a JPEG, and these are the first bytes of one.
  const isJpeg = picture.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  if (!isJpeg) return { error: "That file isn't a picture we can use." };

  try {
    return { path: await savePicture(String(form.get("description") ?? ""), picture) };
  } catch (error) {
    console.error("Saving the picture failed:", error);
    return { error: "The picture couldn't be saved. Please try again." };
  }
}

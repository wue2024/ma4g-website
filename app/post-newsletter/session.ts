import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// The login for the private posting page. Everyone shares NEWSLETTER_PASSWORD.
// Changing the password logs everyone out.

const cookieName = "newsletter-login";
const hoursLoggedIn = 8;

// A short password would be too easy to guess, so it counts as no password.
export function isPasswordSet() {
  return (process.env.NEWSLETTER_PASSWORD ?? "").length >= 12;
}

function matches(a: string, b: string) {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}

// Proves that the cookie was made by this site and that nobody changed its end time.
function sign(expires: string) {
  return createHmac("sha256", process.env.NEWSLETTER_PASSWORD ?? "").update(expires).digest("hex");
}

export async function startSession(password: string) {
  if (!isPasswordSet() || !matches(password, process.env.NEWSLETTER_PASSWORD ?? "")) return false;

  const maxAge = hoursLoggedIn * 60 * 60;
  const expires = String(Date.now() + maxAge * 1000);
  (await cookies()).set(cookieName, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    maxAge,
    path: "/post-newsletter",
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
  return true;
}

export async function endSession() {
  (await cookies()).delete({ name: cookieName, path: "/post-newsletter" });
}

export async function isLoggedIn() {
  if (!isPasswordSet()) return false;
  const [expires, signature] = ((await cookies()).get(cookieName)?.value ?? "").split(".");
  if (!expires || !signature) return false;
  return matches(signature, sign(expires)) && Number(expires) > Date.now();
}

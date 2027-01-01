import { headers } from "next/headers";

// Stops bots from signing up or guessing passwords over and over.
// The counts are only kept in the server's memory and are never saved. They start again when
// the site restarts, and a host that runs several copies of the site counts in each one.

type Count = { used: number; endsAt: number };

const counts = new Map<string, Count>();

// Adds one to a count. Returns false once it has gone over the limit.
export function isUnderLimit(name: string, limit: number, minutes: number) {
  const now = Date.now();
  if (counts.size > 5000) {
    for (const [key, { endsAt }] of counts) if (endsAt <= now) counts.delete(key);
  }

  let count = counts.get(name);
  if (!count || count.endsAt <= now) {
    count = { used: 0, endsAt: now + minutes * 60_000 };
    counts.set(name, count);
  }
  count.used += 1;
  return count.used <= limit;
}

export function resetLimit(name: string) {
  counts.delete(name);
}

// The visitor's internet address. Everyone at one school or home usually shares one.
// TODO: when the site is hosted, check that the host sets this header itself, so bots can't fake it.
export async function getNetwork() {
  const forwarded = (await headers()).get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || "unknown";
}

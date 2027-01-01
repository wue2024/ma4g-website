"use server";

import { addSubscriber, isKitConnected } from "@/lib/kit";
import { getNetwork, isUnderLimit } from "@/lib/limits";

// Sign-ups allowed each hour. A whole class can share one network, so this isn't too low.
const hourlyLimitPerNetwork = 40;
const hourlyLimitForEveryone = 300;

export type Subscriber = {
  firstName: string;
  lastName: string;
  email: string;
  // A box that people can't see. Only bots fill it in.
  trap: string;
};

export type SubscribeResult = "subscribed" | "not-connected" | "not-added" | "too-many" | "failed";

// Adds someone to the subscriber list in Kit.
export async function subscribe(subscriber: Subscriber): Promise<SubscribeResult> {
  if (!isKitConnected()) return "not-connected";

  // Anyone can call this without the form, so check everything again.
  const [firstName, lastName, email] = [
    subscriber?.firstName,
    subscriber?.lastName,
    subscriber?.email,
  ].map((value) => (typeof value === "string" ? value.trim() : ""));
  const isValid =
    firstName &&
    lastName &&
    firstName.length <= 100 &&
    lastName.length <= 100 &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!isValid || subscriber.trap !== "") return "failed";

  const isAllowed =
    isUnderLimit(`signup:${await getNetwork()}`, hourlyLimitPerNetwork, 60) &&
    isUnderLimit("signup", hourlyLimitForEveryone, 60);
  if (!isAllowed) return "too-many";

  try {
    return (await addSubscriber(firstName, lastName, email)) ? "subscribed" : "not-added";
  } catch (error) {
    console.error("Newsletter sign-up failed:", error);
    return "failed";
  }
}

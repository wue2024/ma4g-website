"use server";

import { addSubscriber, isKitConnected } from "@/lib/kit";

export type Subscriber = {
  firstName: string;
  lastName: string;
  email: string;
};

export type SubscribeResult = "subscribed" | "not-connected" | "not-added" | "failed";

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
  if (!isValid) return "failed";

  try {
    return (await addSubscriber(firstName, lastName, email)) ? "subscribed" : "not-added";
  } catch (error) {
    console.error("Newsletter sign-up failed:", error);
    return "failed";
  }
}

export type Subscriber = {
  firstName: string;
  lastName: string;
  email: string;
};

export type SubscribeResult = "subscribed" | "not-connected";

// TODO: send the subscriber to the newsletter service here, then return "subscribed".
// Until then nothing is saved or sent anywhere, and the form says so.
export async function subscribe(subscriber: Subscriber): Promise<SubscribeResult> {
  void subscriber;
  return "not-connected";
}

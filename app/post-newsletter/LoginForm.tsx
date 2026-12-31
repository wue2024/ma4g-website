"use client";

import { useActionState } from "react";
import { logIn } from "./actions";
import styles from "./page.module.css";

export default function LoginForm() {
  const [message, action, isPending] = useActionState(logIn, "");

  return (
    <form action={action} className={styles.login}>
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required />
      <button type="submit" className={styles.main} disabled={isPending}>
        Log in
      </button>
      <p role="alert" className={styles.message}>
        {isPending ? "" : message}
      </p>
    </form>
  );
}

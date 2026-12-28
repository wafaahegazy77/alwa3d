"use client";
import styles from "./FormMessage.module.scss";

export function FormMessage({ error, success }: { error?: string; success?: string }) {
  return (
    <div aria-live="polite" className={styles.live}>
      {error ? <p className={`${styles.message} ${styles.error}`} role="alert">{error}</p>
        : success ? <p className={styles.message}>{success}</p> : null}
    </div>
  );
}

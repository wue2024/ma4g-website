import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <p>Math and AI 4 Girls</p>
        <a href="https://www.instagram.com/mathandai4girls/">Instagram</a>
        <a href="mailto:mathandai4girls@yahoo.com">Email us</a>
      </div>
    </footer>
  );
}

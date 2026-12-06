
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.topLine}>
        <span>MUSKAN. / OBJECTS OF EXPRESSION</span>
        <span>THE FINAL CHAPTER — 001</span>
      </div>

      <div className={styles.main}>
        <div className={styles.message}>
          <span className={styles.eyebrow}>
            SOMETHING DIFFERENT IS ALWAYS BEGINNING
          </span>

          <h2>
            Stay
            <br />
            <em>curious.</em>
          </h2>

          <p>
            Good things begin with a little curiosity.
            Have something in mind? We'd love to hear from you.
          </p>

          <a
            href="tel:+919996565946"
            className={styles.contactLink}
          >
            <span>SAY HELLO</span>
            <span>↗</span>
          </a>
        </div>

        <div className={styles.orbitArtwork} aria-hidden="true">
          <div className={`${styles.orbit} ${styles.orbitOne}`}>
            <span className={styles.orbitDot} />
          </div>

          <div className={`${styles.orbit} ${styles.orbitTwo}`}>
            <span className={styles.orbitDot} />
          </div>

          <div className={styles.orbitThree} />

          <div className={styles.sphere}>
            <span />
          </div>

          <span className={styles.annotation}>
            ENDLESS POSSIBILITIES
          </span>

          <span className={styles.coordinates}>
            C / 001 — 2026
          </span>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.brand}>
          MUSKAN<span>.</span>
          <small>OBJECTS OF EXPRESSION</small>
        </div>

        <nav className={styles.footerNav} aria-label="Footer navigation">
          <a href="#collection">OBJECTS</a>
          <a href="#about">PHILOSOPHY</a>
          <a href="tel:+919996565946">CONTACT</a>
        </nav>

        <span className={styles.copyright}>
          © 2026 MUSKAN. ALL RIGHTS RESERVED.
        </span>
      </div>
    </footer>
  );
}


import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section id="about" className={styles.philosophy}>
      <div className={styles.topLine}>
        <span>MUSKAN. / A POINT OF VIEW</span>
        <span>MANIFESTO — 001</span>
      </div>

      <div className={styles.composition}>
        <div className={styles.headingBlock}>
          <span className={styles.eyebrow}>
            A DIFFERENT WAY OF SEEING
          </span>

          <h2>
            Ordinary
            <br />
            was never
            <br />
            <em>the point.</em>
          </h2>

          <span className={styles.headingIndex}>
            FIG. 001 — FORM &amp; FEELING
          </span>
        </div>

        <div
          className={styles.orbitArtwork}
          aria-hidden="true"
        >
          <div
            className={`${styles.orbit} ${styles.orbitOne}`}
          >
            <span className={styles.orbitDot} />
          </div>

          <div
            className={`${styles.orbit} ${styles.orbitTwo}`}
          >
            <span className={styles.orbitDot} />
          </div>

          <div
            className={`${styles.orbit} ${styles.orbitThree}`}
          />

          <div className={styles.chromeSphere}>
            <span />
          </div>

          <span className={styles.artworkAnnotation}>
            OBJECT / 001
          </span>

          <span className={styles.artworkCoordinates}>
            28° 04&apos; N
            <br />
            73° 18&apos; E
          </span>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomLabel}>
          <span>OUR PHILOSOPHY</span>
          <span>AN ONGOING EXPERIMENT</span>
        </div>

        <p>
          We believe everyday objects deserve extraordinary
          perspectives. Every shape, detail and colour is an
          opportunity to express something different.
        </p>

        <span className={styles.signature}>C. / 2026</span>
      </div>
    </section>
  );
}


import styles from "./EditorialIntroduction.module.css";

export default function EditorialIntroduction() {
  return (
    <section className={styles.intro}>
      <div className={styles.topline}>
        <span className="eyebrow">MUSKAN / Visual study 001</span>
        <span className={styles.toplineRight}>
          Objects with a point of view
        </span>
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        MUSKAN<span>.</span>
      </div>

      <div className={styles.bottom}>
        <span className={styles.index}>A different point of view — 01</span>

        <p>
          Not simply something to carry.
          <br />
          Something to be seen with.
        </p>

        <span className={styles.verticalNote}>
          FORM / FEELING / EXPRESSION
        </span>
      </div>
    </section>
  );
}

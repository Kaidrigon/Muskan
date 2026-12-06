import styles from "./OrbitalInterlude.module.css";

const MATERIALS = "SILK · LINEN · WOOL · CASHMERE · CREPE · SATIN · ".repeat(3);
const MANIFESTO = "BEYOND THE ORDINARY OBJECT · ".repeat(5);

export default function OrbitalInterlude() {
  return (
    <section className={styles.interlude} aria-label="An object in orbit">
      <div className={styles.label}>
        <span className="eyebrow">Object study / 002</span>
        <span className={styles.coordinates}>30° / 01° / CHR</span>
      </div>

      <span className={styles.stageNumber} aria-hidden="true">
        002
      </span>

      <div className={styles.orbitStage}>
        {/* Ring A — material text ring + pearl */}
        <div
          className={styles.orbit}
          style={
            {
              "--size": "100%",
              "--tilt": "-28deg",
              "--pitch": "74deg",
              "--dur": "38s",
            } as React.CSSProperties
          }
        >
          <div className={styles.orbitSpin}>
            <svg className={styles.ring} viewBox="0 0 400 400" aria-hidden="true">
              <defs>
                <path
                  id="orbitalTextA"
                  d="M 200,200 m -186,0 a 186,186 0 1,1 372,0 a 186,186 0 1,1 -372,0"
                />
              </defs>
              <circle cx="200" cy="200" r="198" className={styles.lineStrong} />
              <text className={styles.ringText}>
                <textPath
                  href="#orbitalTextA"
                  textLength="1168"
                  lengthAdjust="spacing"
                >
                  {MATERIALS}
                </textPath>
              </text>
            </svg>
            <span
              className={`${styles.satellite} ${styles.pearl}`}
              style={{ "--top": "0.5%" } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Ring B — measuring tape + button */}
        <div
          className={styles.orbit}
          style={
            {
              "--size": "122%",
              "--tilt": "40deg",
              "--pitch": "68deg",
              "--dur": "64s",
              "--dir": "reverse",
            } as React.CSSProperties
          }
        >
          <div className={styles.orbitSpin}>
            <svg className={styles.ring} viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="199" className={styles.lineSoft} />
              <circle
                cx="200"
                cy="200"
                r="194"
                pathLength="360"
                className={styles.tickMinor}
              />
              <circle
                cx="200"
                cy="200"
                r="191"
                pathLength="360"
                className={styles.tickMajor}
              />
            </svg>
            <span
              className={`${styles.satellite} ${styles.button}`}
              style={{ "--top": "0.2%" } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Ring C — small fast ring + hang tag */}
        <div
          className={styles.orbit}
          style={
            {
              "--size": "76%",
              "--tilt": "100deg",
              "--pitch": "78deg",
              "--dur": "22s",
            } as React.CSSProperties
          }
        >
          <div className={styles.orbitSpin}>
            <svg className={styles.ring} viewBox="0 0 400 400" aria-hidden="true">
              <defs>
                <path
                  id="orbitalTextC"
                  d="M 200,200 m -186,0 a 186,186 0 1,1 372,0 a 186,186 0 1,1 -372,0"
                />
              </defs>
              <circle cx="200" cy="200" r="198" className={styles.lineDashed} />
              <text className={styles.ringTextSmall}>
                <textPath
                  href="#orbitalTextC"
                  textLength="1168"
                  lengthAdjust="spacing"
                >
                  {MANIFESTO}
                </textPath>
              </text>
            </svg>
            <span
              className={`${styles.satellite} ${styles.tag}`}
              style={{ "--top": "0.5%" } as React.CSSProperties}
            >
              SS / 27
            </span>
          </div>
        </div>

        <div className={styles.sculpture}>
          <div className={styles.sculptureHighlight} />
        </div>
      </div>

      <div className={styles.caption}>
        <span>Beyond the ordinary object</span>
        <span>Material / Shape / Imagination</span>
      </div>
    </section>
  );
}
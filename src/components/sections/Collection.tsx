import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import styles from "./Collection.module.css";

export default function Collection() {
  return (
    <section id="collection" className={styles.collection}>
      <div className={styles.topLine}>
        <span>MUSKAN. / OBJECT INDEX</span>
        <span>AN EXPLORATION OF EVERYDAY OBJECTS</span>
        <span>VOL. 01 — 2026</span>
      </div>

      <div className={styles.heading}>
        <div className={styles.headingMain}>
          <span className={styles.eyebrow}>
            001 — THE COLLECTION
          </span>

          <h2>
            Objects
            <br />
            <em>of desire.</em>
          </h2>
        </div>

        <div className={styles.headingNote}>
          <span className={styles.noteMark}>✳</span>
          <p>
            Not simply accessories.
            <br />
            Little expressions of individuality.
          </p>
          <span className={styles.noteIndex}>THREE OBJECTS / ONE POINT OF VIEW</span>
        </div>
      </div>

      <div className={styles.collectionGrid}>
        {products.map((product, index) => {
          const artworkClass =
            index === 0
              ? styles.artworkOne
              : index === 1
                ? styles.artworkTwo
                : styles.artworkThree;

          const cardClass =
            index === 0
              ? styles.cardFeature
              : index === 1
                ? styles.cardSecondary
                : styles.cardThird;

          return (
            <article
              key={product.id}
              className={`${styles.card} ${cardClass}`}
            >
              <Link
                href={`/products/${product.slug}`}
                className={styles.cardLink}
                aria-label={`Discover ${product.name}`}
              >
                <div className={`${styles.artwork} ${artworkClass}`}>
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 700px) 90vw, 55vw"
                      className={styles.productImage}
                    />
                  ) : (
                    <div className={styles.artworkPlaceholder}>
                      <div className={`${styles.orbit} ${styles.orbitOne}`}>
                        <span className={styles.orbitSphere} />
                      </div>

                      <div className={`${styles.orbit} ${styles.orbitTwo}`}>
                        <span className={styles.orbitSphere} />
                      </div>

                      <div className={styles.objectShadow} />

                      <div className={styles.object}>
                        <div className={styles.objectHandle} />
                        <div className={styles.objectBody}>
                          <span className={styles.objectSeam} />
                          <span className={styles.objectHardware} />
                        </div>
                      </div>

                      <span className={styles.artworkLabel}>
                        FORM STUDY / {product.number}
                      </span>

                      <span className={styles.artworkSideNote}>
                        AN OBJECT IN PROGRESS
                      </span>

                      <span className={styles.artworkCross}>+</span>
                    </div>
                  )}

                  <span className={styles.artworkNumber}>
                    {product.number}
                  </span>

                  <span className={styles.viewMark}>↗</span>
                </div>

                <div className={styles.productInfo}>
                  <div>
                    <span className={styles.productCategory}>
                      {product.category}
                    </span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>

                  <span className={styles.productArrow}>↗</span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      <div className={styles.bottomLine}>
        <span>END OF OBJECT INDEX</span>
        <span>MORE TO BE DISCOVERED ↗</span>
      </div>
    </section>
  );
}
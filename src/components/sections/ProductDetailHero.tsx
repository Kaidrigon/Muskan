"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PointerEvent, SyntheticEvent } from "react";

import ProductColorPalette from "@/components/ui/ProductColorPalette";
import {
  DEFAULT_PRODUCT_PALETTE,
  extractPaletteFromImageElement,
} from "@/app/lib/extractImagePalette";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import type { Product } from "@/types/product";
import styles from "./HeroProductComposition.module.css";

type ProductDetailHeroProps = {
  product: Product;
};

const THIRDS = ["33.333%", "66.666%"];

export default function ProductDetailHero({
  product,
}: ProductDetailHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const [paletteColors, setPaletteColors] = useState<string[]>([
    ...DEFAULT_PRODUCT_PALETTE,
  ]);

  function handlePaletteImageLoad(event: SyntheticEvent<HTMLImageElement>) {
    const extractedColors = extractPaletteFromImageElement(
      event.currentTarget
    );

    setPaletteColors(extractedColors);
  }

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const frontY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const backY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  const compositionOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 1],
    [1, 0.85, 0]
  );

  const rulerTop = useTransform(scrollYProgress, [0, 1], ["4%", "96%"]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {
    stiffness: 55,
    damping: 24,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 55,
    damping: 24,
  });

  const frontRotateY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const frontRotateX = useTransform(smoothY, [-1, 1], [3, -3]);

  const backRotate = useTransform(smoothX, [-1, 1], [2, -2]);

  const gridX = useTransform(smoothX, [-1, 1], [6, -6]);
  const gridY = useTransform(smoothY, [-1, 1], [4, -4]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || reduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    pointerX.set((x - 0.5) * 2);
    pointerY.set((y - 0.5) * 2);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const backOrbit = {
    x: [0, -15, -8, 12, 15, 0],
    y: [0, 10, 18, 7, -8, 0],
    rotate: [1, 3, 1, -1, -3, 1],
  };

  const frontFloat = {
    y: [0, -8, 0, 6, 0],
    rotate: [0, 0.4, 0, -0.3, 0],
  };

  return (
    <section
      ref={sectionRef}
      className={styles.heroProduct}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.heroProductIndex}>
        <span>MUSKAN. / OBJECT STUDY</span>
        <span>{product.number}</span>
      </div>

      <div className={styles.productComposition}>
        <div className={styles.compositionGlow} />

        {/* Proportion grid and editorial decorations */}
        <div className={styles.decor} aria-hidden="true">
          <motion.div
            className={styles.proportionGrid}
            style={{
              x: reduceMotion ? 0 : gridX,
              y: reduceMotion ? 0 : gridY,
            }}
          >
            {THIRDS.map((pos) => (
              <motion.span
                key={`v-${pos}`}
                className={styles.gridLineV}
                style={{ left: pos }}
                initial={reduceMotion ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: 1.4,
                  ease: "easeOut",
                  delay: 0.2,
                }}
              />
            ))}

            {THIRDS.map((pos) => (
              <motion.span
                key={`h-${pos}`}
                className={styles.gridLineH}
                style={{ top: pos }}
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 1.4,
                  ease: "easeOut",
                  delay: 0.35,
                }}
              />
            ))}

            {THIRDS.flatMap((x) =>
              THIRDS.map((y) => (
                <span
                  key={`p-${x}-${y}`}
                  className={styles.gridPoint}
                  style={{ left: x, top: y }}
                />
              ))
            )}

            <span className={styles.goldenLine}>
              <em>Φ 1.618</em>
            </span>
          </motion.div>

          <div className={styles.ruler}>
            <motion.span
              className={styles.rulerMarker}
              style={{
                top: reduceMotion ? "4%" : rulerTop,
              }}
            />
          </div>

          <span className={`${styles.cropMark} ${styles.cropTL}`} />
          <span className={`${styles.cropMark} ${styles.cropTR}`} />
          <span className={`${styles.cropMark} ${styles.cropBL}`} />
          <span className={`${styles.cropMark} ${styles.cropBR}`} />
        </div>

        {/* Back photograph */}
        {product.backImage && (
          <motion.div
            className={`${styles.productPhoto} ${styles.productPhotoBack}`}
            style={{
              y: reduceMotion ? 0 : backY,
              rotate: reduceMotion ? 0 : backRotate,
              opacity: compositionOpacity,
            }}
          >
            <motion.div
              className={styles.orbitMotion}
              animate={reduceMotion ? undefined : backOrbit}
              transition={{
                duration: 23,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
              }}
            >
              <div className={styles.photoIndex}>
                REVERSE / {product.id}
              </div>

              <div className={styles.photoImage}>
                <Image
                  src={product.backImage}
                  alt={`Back view of ${product.name}`}
                  fill
                  sizes="(max-width: 700px) 42vw, 31vw"
                  loading="lazy"
                  draggable={false}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Main front photograph */}
        <motion.div
          className={`${styles.productPhoto} ${styles.productPhotoFront}`}
          style={{
            y: reduceMotion ? 0 : frontY,
            rotateX: reduceMotion ? 0 : frontRotateX,
            rotateY: reduceMotion ? 0 : frontRotateY,
            opacity: compositionOpacity,
          }}
        >
          <div className={styles.photoIndex}>
            FRONT / {product.id}
          </div>

          <motion.div
            className={styles.photoImage}
            animate={reduceMotion ? undefined : frontFloat}
            transition={{
              duration: 7,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            {product.image && (
              <Image
                src={product.image}
                alt={`Front view of ${product.name}`}
                fill
                priority
                sizes="(max-width: 700px) 86vw, 63vw"
                draggable={false}
                onLoad={handlePaletteImageLoad}
                style={{ objectFit: "contain" }}
              />
            )}
          </motion.div>
        </motion.div>

        {/* Product information annotations */}
        <ul className={styles.specs} aria-hidden="true">
          <li>
            <span>OBJECT</span>
            {product.number}
          </li>
          <li>
            <span>FORM</span>
            {product.category}
          </li>
          <li>
            <span>POINT OF VIEW</span>
            Everyday expression
          </li>
        </ul>

        <ProductColorPalette
          colors={paletteColors}
          title={product.name.toUpperCase()}
        />

        <div className={`${styles.compositionCaption} ${styles.captionLeft}`}>
          TWO-SIDED STUDY
          <span>{product.number}</span>
        </div>

        <div className={`${styles.compositionCaption} ${styles.captionRight}`}>
          FRONT / REVERSE
          <span>AN OBJECT OF EXPRESSION</span>
        </div>
      </div>

      {/* Product name and description */}
      <div className={styles.heroProductCopy}>
        <div>
          <span className={styles.eyebrow}>
            A LITTLE OUT OF THE ORDINARY
          </span>

          <h1>
            {product.name}
            <br />
            <em>of expression.</em>
          </h1>
        </div>

        <div className={styles.heroProductDescription}>
          <p>{product.description}</p>

          <a href="#details" className={styles.heroProductLink}>
            DISCOVER THE OBJECT <span>↓</span>
          </a>
        </div>
      </div>

      <div className={styles.heroProductScroll}>
        SCROLL TO DISCOVER ↓
      </div>
    </section>
  );
}
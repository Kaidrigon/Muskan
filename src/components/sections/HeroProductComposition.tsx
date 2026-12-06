"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PointerEvent, SyntheticEvent } from "react";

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

import styles from "./HeroProductComposition.module.css";

/* Style theory data -------------------------------------------------- */

// Rule of thirds guide positions
const THIRDS = ["33.333%", "66.666%"];

// 60 / 30 / 10 proportion weights
const PALETTE_WEIGHTS = [60, 30, 10];

// Lookbook-style spec list
const SPECS = [
  { label: "FORM", value: "Structured" },
  { label: "FINISH", value: "Soft matte" },
  { label: "TONE", value: "Blush" },
  { label: "HARDWARE", value: "Polished gold" },
];

export default function HeroProductComposition() {
  const sectionRef = useRef<HTMLElement>(null);
  const [paletteColors, setPaletteColors] = useState<string[]>([
    ...DEFAULT_PRODUCT_PALETTE,
  ]);

  function handlePaletteImageLoad(event: SyntheticEvent<HTMLImageElement>) {
    const extractedColors = extractPaletteFromImageElement(
      event.currentTarget
    );
    if (extractedColors.length > 0) {
      setPaletteColors(extractedColors);
    }
  }

  const reduceMotion = useReducedMotion();

  // Scroll-based composition movement
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const frontY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const topY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const backY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const compositionOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 1],
    [1, 0.85, 0]
  );

  // Tailor's tape marker follows scroll progress
  const rulerTop = useTransform(scrollYProgress, [0, 1], ["4%", "96%"]);

  // Smooth pointer interaction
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

  const topRotate = useTransform(smoothX, [-1, 1], [-2, 2]);
  const backRotate = useTransform(smoothX, [-1, 1], [2, -2]);

  // Proportion grid drifts very slightly against the pointer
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

  // Each secondary view has its own orbital journey.
  const topOrbit = {
    x: [0, 16, 25, 12, -10, 0],
    y: [0, -12, 0, 14, 8, 0],
    rotate: [-2, 0, 2, 1, -1, -2],
  };

  const backOrbit = {
    x: [0, -18, -12, 10, 18, 0],
    y: [0, 12, 20, 8, -10, 0],
    rotate: [1, 3, 1, -1, -3, 1],
  };

  const frontFloat = {
    y: [0, -8, 0, 6, 0],
    rotate: [0, 0.4, 0, -0.3, 0],
  };

  const paletteItems = paletteColors.slice(0, 3).map((color, index) => ({
    name: color.toUpperCase(),
    color,
    pct: PALETTE_WEIGHTS[index] ?? 10,
  }));

  return (
    <section
      ref={sectionRef}
      className={styles.heroProduct}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Top information strip */}
      <div className={styles.heroProductIndex}>
        <span>AN OBJECT OF EXPRESSION</span>
        <span>01 — 03</span>
      </div>

      {/* Main product composition */}
      <div className={styles.productComposition}>
        <div className={styles.compositionGlow} />

        {/* ---------- Style theory decorations (behind the photos) ---------- */}
        <div className={styles.decor} aria-hidden="true">
          {/* Proportion grid: rule of thirds + golden section */}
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
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
              />
            ))}

            {THIRDS.map((pos) => (
              <motion.span
                key={`h-${pos}`}
                className={styles.gridLineH}
                style={{ top: pos }}
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.35 }}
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

            {/* Golden section line */}
            <span className={styles.goldenLine}>
              <em>Φ 1.618</em>
            </span>
          </motion.div>

          {/* Tailor's tape measure */}
          <div className={styles.ruler}>
            <motion.span
              className={styles.rulerMarker}
              style={{ top: reduceMotion ? "4%" : rulerTop }}
            />
          </div>

          {/* Print-editorial crop marks */}
          <span className={`${styles.cropMark} ${styles.cropTL}`} />
          <span className={`${styles.cropMark} ${styles.cropTR}`} />
          <span className={`${styles.cropMark} ${styles.cropBL}`} />
          <span className={`${styles.cropMark} ${styles.cropBR}`} />
        </div>

        {/* Top view */}
        <motion.div
          className={`${styles.productPhoto} ${styles.productPhotoTop}`}
          style={{
            y: reduceMotion ? 0 : topY,
            rotate: reduceMotion ? 0 : topRotate,
            opacity: compositionOpacity,
          }}
        >
          <motion.div
            className={styles.orbitMotion}
            animate={reduceMotion ? undefined : topOrbit}
            transition={{
              duration: 19,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            <div className={styles.photoIndex}></div>

            <div className={styles.photoImage}>
              <Image
                src="/images/pink-bag-top.webp"
                alt="Top view of the pink handbag showing its interior and gold handles"
                fill
                sizes="(max-width: 700px) 42vw, 30vw"
                loading="lazy"
                draggable={false}
                style={{ objectFit: "contain" }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Back view */}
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
            <div className={styles.photoIndex}></div>

            <div className={styles.photoImage}>
              <Image
                src="/images/pink-bag-back.webp"
                alt="Back view of the pink structured handbag"
                fill
                sizes="(max-width: 700px) 42vw, 31vw"
                loading="lazy"
                draggable={false}
                style={{ objectFit: "contain" }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Main front view */}
        <motion.div
          className={`${styles.productPhoto} ${styles.productPhotoFront}`}
          style={{
            y: reduceMotion ? 0 : frontY,
            rotateX: reduceMotion ? 0 : frontRotateX,
            rotateY: reduceMotion ? 0 : frontRotateY,
            opacity: compositionOpacity,
          }}
        >
          <div className={styles.photoIndex}></div>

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
            <Image
              src="/images/pink-bag-front.webp"
              alt="Front view of the pink handbag with gold handle and hardware"
              fill
              priority
              sizes="(max-width: 700px) 86vw, 63vw"
              draggable={false}
              onLoad={handlePaletteImageLoad}
              style={{ objectFit: "contain" }}
            />
          </motion.div>
        </motion.div>

        {/* ---------- Style theory decorations (in front, never over photos) ---------- */}

        {/* Lookbook spec list */}
        <ul className={styles.specs} aria-hidden="true">
          {SPECS.map((spec) => (
            <li key={spec.label}>
              <span>{spec.label}</span>
              {spec.value}
            </li>
          ))}
        </ul>

        {/* 60 / 30 / 10 colour harmony */}
        <div className={styles.palette} aria-hidden="true">
          <span className={styles.paletteTitle}>COLOUR HARMONY · 60 / 30 / 10</span>

          <div className={styles.paletteBar}>
            {paletteItems.map((p) => (
              <i
                key={p.name}
                style={{ flexGrow: p.pct, background: p.color }}
              />
            ))}
          </div>

          <ul className={styles.paletteList}>
            {paletteItems.map((p) => (
              <li key={p.name}>
                <b style={{ background: p.color }} />
                {p.name}
                <span>{p.pct}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Editorial captions */}
        <div className={`${styles.compositionCaption} ${styles.captionLeft}`}>
          FORM STUDY
          <span>01 — 03</span>
        </div>

        <div className={`${styles.compositionCaption} ${styles.captionRight}`}>
          PINK / GOLD
          <span>AN EVERYDAY OBJECT</span>
        </div>
      </div>

      {/* Hero heading */}
      <div className={styles.heroProductCopy}>
        <div>
          <span className={styles.eyebrow}>
            A LITTLE OUT OF THE ORDINARY
          </span>

          <h1>
            Made to
            <br />
            <em>be noticed.</em>
          </h1>
        </div>

        <div className={styles.heroProductDescription}>
          <p>
            A considered silhouette, soft blush tones and golden
            details. Meet the object we&apos;re looking at a little closer.
          </p>

          <a href="#collection" className={styles.heroProductLink}>
            DISCOVER THE COLLECTION <span>↗</span>
          </a>
        </div>
      </div>

      <div className={styles.heroProductScroll}>
        SCROLL TO DISCOVER ↓
      </div>
    </section>
  );
}
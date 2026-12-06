
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { products } from "@/data/products";
import ProductDetailHero from "@/components/sections/ProductDetailHero";
import styles from "./ProductPage.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "Object not found | MUSKAN.",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const productIndex = products.findIndex(
    (item) => item.slug === slug
  );

  if (productIndex === -1) {
    notFound();
  }

  const product = products[productIndex];

  const nextProduct =
    products[(productIndex + 1) % products.length];

  const contactHref = `tel:+91996565946?subject=${encodeURIComponent(
    `Enquiry about ${product.name}`
  )}`;

  return (
    <main className={styles.productPage}>
      <ProductDetailHero product={product} />

      {/* Product story */}
      <section id="details" className={styles.story}>
        <div className={styles.storyTop}>
          <span>MUSKAN. / THE OBJECT</span>
          <span>{product.number} — A CLOSER LOOK</span>
        </div>

        <div className={styles.storyGrid}>
          <div className={styles.storyHeading}>
            <span>01 — THE IDEA</span>

            <h2>
              A little
              <br />
              <em>extraordinary.</em>
            </h2>
          </div>

          <div className={styles.storyCopy}>
            <p>{product.description}</p>

            <p>
              A handbag can be more than something you carry.
              It can be a reflection of your taste, your
              personality and the little details that make
              everyday life feel special.
            </p>
          </div>
        </div>
      </section>

      {/* MUSKAN brand philosophy */}
      <section className={styles.brandStatement}>
        <span className={styles.statementIndex}>
          02 — THE MUSKAN POINT OF VIEW
        </span>

        <div className={styles.statementContent}>
          <h2>
            A different kind
            <br />
            of <em>luxury.</em>
          </h2>

          <p>
            We believe expressive style should feel within reach.
            MUSKAN brings together distinctive everyday handbags
            and an appreciation for thoughtful design, with
            accessible prices in mind.
          </p>
        </div>
      </section>

      {/* Brand principles */}
      <section className={styles.values}>
        <article className={styles.value}>
          <span>001 / DESIGN</span>
          <h3>Distinctive by nature.</h3>
          <p>
            Everyday silhouettes, seen from a different
            perspective.
          </p>
        </article>

        <article className={styles.value}>
          <span>002 / EXPRESSION</span>
          <h3>Made to be noticed.</h3>
          <p>
            Objects that bring a little individuality
            into everyday dressing.
          </p>
        </article>

        <article className={styles.value}>
          <span>003 / ACCESSIBILITY</span>
          <h3>Luxury within reach.</h3>
          <p>
            A considered approach to style without
            the extraordinary price tag.
          </p>
        </article>
      </section>

      {/* Contact */}
      <section className={styles.contact}>
        <div className={styles.contactCopy}>
          <span className={styles.contactEyebrow}>
            03 — MAKE IT YOURS
          </span>

          <h2>
            Interested
            <br />
            in <em>{product.name}?</em>
          </h2>

          <p>
            Have a question about this object?
            Get in touch to enquire about availability
            and more details.
          </p>
        </div>

        <a href={contactHref} className={styles.contactButton}>
          ENQUIRE ABOUT THIS OBJECT
          <span>↗</span>
        </a>
      </section>

      {/* Navigation */}
      <div className={styles.bottomNav}>
        <Link href="/#collection">
          ← BACK TO COLLECTION
        </Link>

        <Link href={`/products/${nextProduct.slug}`}>
          NEXT OBJECT: {nextProduct.name.toUpperCase()} ↗
        </Link>
      </div>
    </main>
  );
}

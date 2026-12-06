
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const navigation = [
  { label: "Objects", href: "#collection" },
  { label: "Philosophy", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header
        className={`${styles.navbar} ${
          scrolled ? styles.scrolled : ""
        } ${menuOpen ? styles.menuActive : ""}`}
      >
        <div className={styles.navInner}>
          {/* Brand */}
          <Link
            href="/"
            className={styles.brand}
            aria-label="MUSKAN home"
            onClick={closeMenu}
          >
            MUSKAN<span>.</span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className={styles.desktopNav}
            aria-label="Main navigation"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={styles.navLink}
              >
                <span className={styles.navNumber}>
                  0{index + 1}
                </span>
                {item.label}
                {item.label === "Contact" && (
                  <span className={styles.arrow}>↗</span>
                )}
              </Link>
            ))}
          </nav>

          {/* Editorial descriptor */}
          <div className={styles.navAside}>
            <span>OBJECTS OF</span>
            <span>EXPRESSION</span>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={menuOpen ? styles.lineOpenOne : ""} />
            <span className={menuOpen ? styles.lineOpenTwo : ""} />
          </button>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileMenuInner}>
          <span className={styles.mobileEyebrow}>
            EXPLORE MUSKAN
          </span>

          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={styles.mobileNavLink}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
              >
                <span className={styles.mobileNavNumber}>
                  0{index + 1}
                </span>

                <span>{item.label}</span>

                <span className={styles.mobileArrow}>↗</span>
              </Link>
            ))}
          </nav>

          <div className={styles.mobileMenuFooter}>
            <span>A DIFFERENT PERSPECTIVE</span>
            <span>MUSKAN. © 2026</span>
          </div>
        </div>
      </div>
    </>
  );
}

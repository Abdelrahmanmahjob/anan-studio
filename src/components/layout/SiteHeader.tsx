"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
  locale: string;
  labels: {
    home: string;
    classes: string;
    about: string;
    pricing: string;
    contact: string;
    articles: string;
    bookClass: string;
    exploreClasses: string;
    language: string;
    openMenu: string;
    closeMenu: string;
    navigation: string;
  };
}

const links = [
  ["home", "/"],
  ["classes", "/classes"],
  ["about", "/about"],
  ["pricing", "/pricing"],
  ["contact", "/contact"],
  ["articles", "/articles"],
] as const;

export function SiteHeader({ locale, labels }: SiteHeaderProps) {
  const pathname = usePathname();
  const isLightPage = pathname === "/pricing" || pathname === "/articles";
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isSolid = isScrolled;

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <header className={`${styles.header} ${isLightPage ? styles.lightTop : ""} ${isSolid ? styles.solid : ""}`}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Anan Studio home">
          <Image
            src="/anan-studio-logo.png"
            alt="Anan Studio"
            width={147}
            height={200}
            priority
            style={{ width: "auto" }}
          />
          <span>Anan Studio</span>
        </Link>

        <button
          className={styles.menuToggle}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
          aria-label={labels.navigation}
        >
          <div className={styles.navLinks}>
            {links.map(([key, href]) => (
              <Link
                key={key}
                href={href}
                className={pathname === href ? styles.activeLink : undefined}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {labels[key]}
              </Link>
            ))}
            <Link
              className={styles.languageLink}
              href={pathname}
              locale={nextLocale}
              onClick={() => setMenuOpen(false)}
            >
              {labels.language}
            </Link>
          </div>

          <div className={styles.actions}>
            <Link className={styles.primaryButton} href="/contact" onClick={() => setMenuOpen(false)}>
              {labels.bookClass}
            </Link>
            <Link className={styles.secondaryButton} href="/classes" onClick={() => setMenuOpen(false)}>
              {labels.exploreClasses}
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}

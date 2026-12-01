"use client";

import Image from "next/image";
import { useRef } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { gsap, registerGsapPlugins, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useEffect } from "react";
import styles from "./SiteFooter.module.css";

registerGsapPlugins();

interface FooterLink {
  label: string;
  href: "/" | "/classes" | "/about" | "/pricing" | "/contact" | "/articles";
}

interface SiteFooterProps {
  links: FooterLink[];
  tagline: string;
  navigationLabel: string;
  rights: string;
  isArabic: boolean;
}

export function SiteFooter({ links, tagline, navigationLabel, rights, isArabic }: SiteFooterProps) {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, isArabic]);

  useGSAP(() => {
    const footer = footerRef.current;
    if (!footer || !contentRef.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(contentRef.current?.children ?? [], {
        y: 18,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: footer, start: "top 92%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className={styles.siteFooter} dir={isArabic ? "rtl" : "ltr"}>
      <div ref={contentRef} className={styles.footerContent}>
        <div className={styles.brandBlock}>
          <Link className={styles.brand} href="/" aria-label="Anan Studio home">
            <Image src="/anan-studio-logo.png" alt="Anan Studio" width={59} height={80} style={{ width: "auto", height: "3rem" }} />
            <span>Anan Studio</span>
          </Link>
          <p>{tagline}</p>
        </div>
        <nav className={styles.footerNav} aria-label={navigationLabel}>
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Anan Studio. {rights}</span>
          <span>{isArabic ? "أنان ستوديو" : "Move with purpose."}</span>
        </div>
      </div>
    </footer>
  );
}

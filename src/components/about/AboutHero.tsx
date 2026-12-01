"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/data/classes";
import styles from "./AboutPage.module.css";

const copy = {
  en: {
    eyebrow: "Your path / Anan Studio",
    title: "Movement begins with intention",
    description:
      "A welcoming place to build strength, restore balance, and move with purpose.",
    alt: "A quiet Pilates studio opening onto a garden",
  },
  ar: {
    eyebrow: "رحلتك / أنان ستوديو",
    title: "تبدأ الحركة بالوعي والنية",
    description: "مساحة ترحب بك لبناء القوة واستعادة التوازن والتحرك بوعي.",
    alt: "استوديو بيلاتس هادئ يطل على حديقة",
  },
} satisfies Record<Locale, { eyebrow: string; title: string; description: string; alt: string }>;

export function AboutHero({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const text = copy[locale];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline.fromTo(imageRef.current, { scale: 1.04 }, { scale: 1, duration: 1.2 });
      timeline.fromTo(contentRef.current, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, "-=0.7");
      return () => timeline.kill();
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className={styles.hero} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="about-hero-title">
      <div ref={imageRef} className={styles.heroImage}>
        <Image src="/images/about/about-hero.webp" alt={text.alt} fill priority sizes="100vw" />
      </div>
      <span className={styles.heroShade} aria-hidden="true" />
      <div ref={contentRef} className={styles.heroContent}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h1 id="about-hero-title">{text.title}</h1>
        <p className={styles.heroDescription}>{text.description}</p>
      </div>
    </section>
  );
}

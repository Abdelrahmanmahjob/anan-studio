"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/data/classes";
import styles from "./ClassesHero.module.css";

const copy = {
  en: {
    eyebrow: "Anan Studio / Classes",
    title: "Find the practice that fits you",
    description:
      "Explore a range of thoughtfully designed classes for every experience level, from restorative sessions to strength-focused training.",
    imageAlt: "A calm, light-filled wellness studio with Pilates equipment",
  },
  ar: {
    eyebrow: "أنان ستوديو / الحصص",
    title: "اعثر على الممارسة المناسبة لك",
    description:
      "اكتشف حصصًا مصممة بعناية لمختلف مستويات الخبرة، من الممارسات الهادئة إلى تمارين بناء القوة.",
    imageAlt: "مساحة هادئة ومضيئة في استوديو للعافية ومعدات بيلاتس",
  },
} satisfies Record<
  Locale,
  { eyebrow: string; title: string; description: string; imageAlt: string }
>;

export function ClassesHero({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";
  const content = copy[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline.fromTo(
          imageRef.current,
          { scale: 1.035 },
          { scale: 1, duration: 1.15 },
        );
        timeline.fromTo(
          copyRef.current,
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
          "-=0.7",
        );
        return () => timeline.kill();
      });
      return () => motion.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="classes-hero-title"
    >
      <div className={styles.imageFrame}>
        <div ref={imageRef} className={styles.imageMotion}>
          <Image
            src="/images/classes/classes-hero.webp"
            alt={content.imageAlt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 67vw"
          />
        </div>
        <span className={styles.imageShade} aria-hidden="true" />
      </div>

      <div ref={copyRef} className={styles.copyPanel}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h1 id="classes-hero-title">{content.title}</h1>
        <p className={styles.description}>{content.description}</p>
      </div>
    </section>
  );
}

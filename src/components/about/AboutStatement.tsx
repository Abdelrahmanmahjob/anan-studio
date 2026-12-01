"use client";

import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/data/classes";
import styles from "./AboutPage.module.css";

registerGsapPlugins();

const copy = {
  en: {
    eyebrow: "Our belief",
    statement: "Every practice should leave you stronger, calmer, and more connected.",
  },
  ar: {
    eyebrow: "ما نؤمن به",
    statement: "كل ممارسة تمنحك قوة أكبر وهدوءًا أعمق واتصالًا أوثق بذاتك.",
  },
} satisfies Record<Locale, { eyebrow: string; statement: string }>;

export function AboutStatement({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const text = copy[locale];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(contentRef.current, { y: 22, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className={styles.statement} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="about-statement-title">
      <div ref={contentRef} className={styles.statementContent}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h2 id="about-statement-title">{text.statement}</h2>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./HeroSection.module.css";

registerGsapPlugins();

export function HeroSection({
  locale,
  labels,
}: {
  locale: string;
  labels: [string, string, string];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const labelsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const durations = getComputedStyle(section);
      const seconds = (name: string, fallback: number) =>
        Number.parseFloat(durations.getPropertyValue(name)) || fallback;
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .fromTo(backdropRef.current, { scale: 1.08 }, { scale: 1, duration: seconds("--motion-hero-reveal", 1.8) })
          .from(labelsRef.current.filter(Boolean), { y: 14, autoAlpha: 0, stagger: 0.1, duration: seconds("--motion-label-reveal", 0.65) }, "-=0.3")
          .from(wordmarkRef.current, { yPercent: 12, autoAlpha: 0, duration: seconds("--motion-wordmark-reveal", 0.9) }, "-=0.35");
      });
      return () => motion.revert();
    },
    { scope: sectionRef, dependencies: [locale] },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      aria-label={locale === "ar" ? "الرئيسية" : "Home"}
    >
      <div ref={backdropRef} className={styles.backdrop} aria-hidden="true" />
      <div className={styles.bottom}>
        <Container
          className={styles.categoryLabels}
          aria-label={locale === "ar" ? "أنشطة الاستوديو" : "Studio practices"}
        >
          {labels.map((label, index) => (
            <span
              ref={(element) => { labelsRef.current[index] = element; }}
              key={label}
            >
              {label}
            </span>
          ))}
        </Container>
        <Container className={styles.wordmarkWrap} aria-hidden="true">
          <div ref={wordmarkRef} className={styles.wordmark}>ANAN STUDIO</div>
        </Container>
      </div>
    </section>
  );
}

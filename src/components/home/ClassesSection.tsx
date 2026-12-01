"use client";

import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./ClassesSection.module.css";

registerGsapPlugins();

const classSlugs = [
  "reformer-pilates",
  "breathwork",
  "mat-pilates",
  "yoga-flow",
  "private-sessions",
] as const;

interface ClassesSectionProps {
  locale: string;
  title: string;
  description: string;
  items: [string, string, string, string, string];
}

export function ClassesSection({
  locale,
  title,
  description,
  items,
}: ClassesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = sectionRef.current;
        if (!trigger) return;
        gsap.from(headingRef.current, {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger, start: "top 72%" },
        });
        gsap.from(descriptionRef.current, {
          y: 18,
          autoAlpha: 0,
          duration: 0.65,
          delay: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger, start: "top 72%" },
        });
        gsap.from(cardRefs.current.filter(Boolean), {
          y: 32,
          autoAlpha: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger, start: "top 65%" },
        });
      });
      return () => motion.revert();
    },
    { scope: sectionRef, dependencies: [locale] },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.classesSection}
      aria-labelledby="classes-title"
    >
      <div className={styles.classesIntro}>
        <h2 ref={headingRef} id="classes-title">{title}</h2>
        <p ref={descriptionRef}>{description}</p>
      </div>
      <div className={styles.classGrid}>
        {items.map((item, index) => (
          <Link
            ref={(element) => { cardRefs.current[index] = element; }}
            key={item}
            href={`/classes/${classSlugs[index]}`}
            className={`${styles.classCard} ${styles[`classCard${index + 1}`]}`}
          >
            <span className={styles.classScrim} aria-hidden="true" />
            <span className={styles.className}>{item}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

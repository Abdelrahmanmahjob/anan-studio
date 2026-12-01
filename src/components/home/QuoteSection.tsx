"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./QuoteSection.module.css";

registerGsapPlugins();

export interface QuoteSectionCopy {
  eyebrow: string;
  lineOne: string;
  lineTwo: string;
  lineTwoEnd: string;
  lineThree: string;
  lineFourBefore: string;
  lineFourAfter: string;
}

export function QuoteSection({ copy }: { copy: QuoteSectionCopy }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const imageRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(eyebrowRef.current, {
        y: 20,
        autoAlpha: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
      });
      gsap.from(lineRefs.current.filter(Boolean), {
        y: 34,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 73%", once: true },
      });
      gsap.from(imageRefs.current.filter(Boolean), {
        scale: 0.82,
        autoAlpha: 0,
        duration: 0.7,
        delay: 0.35,
        stagger: 0.16,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: section, start: "top 73%", once: true },
      });
    });

    return () => motion.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.quoteSection} aria-labelledby="home-quote-title">
      <div className={styles.quoteContent}>
        <p ref={eyebrowRef} className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 id="home-quote-title" className={styles.quoteHeading}>
          <span ref={(element) => { lineRefs.current[0] = element; }} className={styles.quoteLine}>{copy.lineOne}</span>
          <span ref={(element) => { lineRefs.current[1] = element; }} className={styles.quoteLine}>
            {copy.lineTwo}
            <span ref={(element) => { imageRefs.current[0] = element; }} className={styles.inlineImage} aria-hidden="true">
              <Image src="/images/home/quote-portrait.webp" alt="" fill sizes="(max-width: 600px) 5.5rem, 9rem" />
            </span>
            <span aria-hidden="true">{copy.lineTwoEnd}</span>
          </span>
          <span ref={(element) => { lineRefs.current[2] = element; }} className={styles.quoteLine}>{copy.lineThree}</span>
          <span ref={(element) => { lineRefs.current[3] = element; }} className={styles.quoteLine}>
            {copy.lineFourBefore}
            <span ref={(element) => { imageRefs.current[1] = element; }} className={styles.inlineImage} aria-hidden="true">
              <Image src="/images/home/quote-movement.webp" alt="" fill sizes="(max-width: 600px) 5.5rem, 9rem" />
            </span>
            {copy.lineFourAfter}
          </span>
        </h2>
      </div>
    </section>
  );
}

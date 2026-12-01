"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./FAQSection.module.css";

registerGsapPlugins();

interface FAQSectionProps {
  title: string;
  description: string;
  dummyLabel: string;
  items: Array<{ question: string; answer: string }>;
  isArabic: boolean;
}

export function FAQSection({ title, description, dummyLabel, items, isArabic }: FAQSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const answerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(headingRef.current, {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
      });
      gsap.from(itemRefs.current.filter(Boolean), {
        y: 18,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 70%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: sectionRef });

  useGSAP(() => {
    answerRefs.current.forEach((panel, index) => {
      if (!panel) return;
      const isOpen = activeIndex === index;
      gsap.to(panel, {
        height: isOpen ? "auto" : 0,
        autoAlpha: isOpen ? 1 : 0,
        duration: 0.42,
        ease: "power2.inOut",
        overwrite: true,
      });
    });
  }, { scope: sectionRef, dependencies: [activeIndex] });

  return (
    <section ref={sectionRef} className={styles.faqSection} dir={isArabic ? "rtl" : "ltr"} aria-labelledby="faq-title">
      <div className={styles.faqLayout}>
        <div ref={headingRef} className={styles.faqIntro}>
          <span className={styles.dummyLabel}>{dummyLabel}</span>
          <h2 id="faq-title">{title}</h2>
          <p>{description}</p>
        </div>
        <div className={styles.faqList}>
          {items.map((item, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <article className={styles.faqItem} key={item.question} ref={(el) => { itemRefs.current[index] = el; }}>
                <h3 className={styles.questionHeading}>
                  <button
                    className={styles.questionButton}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={answerId}
                  className={styles.answerPanel}
                  ref={(el) => { answerRefs.current[index] = el; }}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

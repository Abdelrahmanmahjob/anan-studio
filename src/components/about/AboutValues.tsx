"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/data/classes";
import styles from "./AboutPage.module.css";

registerGsapPlugins();

const copy = {
  en: {
    eyebrow: "The Anan approach",
    title: "Designed around what matters most",
    values: [
      {
        title: "Beautiful Studio",
        description: "Calm interiors and thoughtful details make room to focus on how you feel.",
        image: "/images/about/studio-values.webp",
        imageAlt: "A light-filled studio interior with garden views",
      },
      {
        title: "Experienced Instructors",
        description: "Attentive guidance helps every body find a safe and steady way to move.",
        image: "/images/about/instructors.webp",
        imageAlt: "An instructor offering attentive movement guidance",
      },
      {
        title: "Personal Guidance",
        description: "Every practice can meet you where you are and grow with your goals.",
        image: "/images/about/personal-guidance.webp",
        imageAlt: "A member receiving one-to-one practice guidance",
      },
    ],
  },
  ar: {
    eyebrow: "نهج أنان",
    title: "تصميم يضع ما يهمك في القلب",
    values: [
      {
        title: "استوديو جميل",
        description: "أجواء هادئة وتفاصيل مدروسة تمنحك مساحة للتركيز على شعورك.",
        image: "/images/about/studio-values.webp",
        imageAlt: "استوديو مضيء يطل على الحديقة",
      },
      {
        title: "مدربون ذوو خبرة",
        description: "إرشاد متأنٍ يساعد كل شخص على إيجاد طريقة آمنة ومتوازنة للحركة.",
        image: "/images/about/instructors.webp",
        imageAlt: "مدرب يقدم إرشادات حركية باهتمام",
      },
      {
        title: "توجيه يناسبك",
        description: "تواكب كل ممارسة احتياجاتك الحالية وتتطور مع أهدافك.",
        image: "/images/about/personal-guidance.webp",
        imageAlt: "عضوة تتلقى توجيهًا فرديًا خلال الممارسة",
      },
    ],
  },
} satisfies Record<Locale, { eyebrow: string; title: string; values: { title: string; description: string; image: string; imageAlt: string }[] }>;

export function AboutValues({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const text = copy[locale];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = cardsRef.current.filter((card): card is HTMLDivElement => card !== null);
      gsap.fromTo([headingRef.current, ...cards], { y: 24, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 76%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className={styles.values} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="about-values-title">
      <div ref={headingRef} className={styles.sectionHeading}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h2 id="about-values-title">{text.title}</h2>
      </div>
      <div className={styles.valuesGrid}>
        {text.values.map((value, index) => (
          <div
            key={value.title}
            ref={(element) => { cardsRef.current[index] = element; }}
            className={`${styles.valueCard} ${styles.valueImage}`}
          >
            <Image src={value.image} alt={value.imageAlt} fill sizes="(max-width: 760px) 90vw, 32vw" />
            <span className={styles.valueImageShade} aria-hidden="true" />
            <span className={styles.valueIndex}>0{index + 1}</span>
            <div className={styles.valueContent}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

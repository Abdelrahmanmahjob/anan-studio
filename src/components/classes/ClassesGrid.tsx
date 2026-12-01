"use client";

import Image from "next/image";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import type { ClassDetails, Locale } from "@/data/classes";
import styles from "./ClassesGrid.module.css";

registerGsapPlugins();

const copy = {
  en: {
    title: "Explore Our Classes",
    description: "Find a practice that feels right for your body and your day.",
    sample: "Sample class details",
    duration: "Duration",
    level: "Level",
    openClass: "View class details",
  },
  ar: {
    title: "استكشف حصصنا",
    description: "اختر ممارسة تناسب جسمك وإيقاع يومك.",
    sample: "بيانات الحصص تجريبية",
    duration: "المدة",
    level: "المستوى",
    openClass: "عرض تفاصيل الحصة",
  },
} satisfies Record<Locale, Record<string, string>>;

export function ClassesGrid({
  locale,
  classes,
}: {
  locale: Locale;
  classes: ClassDetails[];
}) {
  const content = copy[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = sectionRef.current;
        const cards = cardRefs.current.filter(
          (card): card is HTMLAnchorElement => card !== null,
        );
        if (!trigger || cards.length === 0) return;

        const timeline = gsap.timeline({
          scrollTrigger: { trigger, start: "top 72%", once: true },
        });
        timeline.fromTo(
          headingRef.current,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65, ease: "power3.out" },
        );
        timeline.fromTo(
          cards,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.35",
        );
        return () => timeline.scrollTrigger?.kill();
      });
      return () => motion.revert();
    },
    { scope: sectionRef, dependencies: [locale, classes] },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      dir={locale === "ar" ? "rtl" : "ltr"}
      aria-labelledby="classes-list-title"
    >
      <div className={styles.intro}>
        <p className={styles.sampleLabel}>{content.sample}</p>
        <h2 ref={headingRef} id="classes-list-title">
          {content.title}
        </h2>
        <p className={styles.description}>{content.description}</p>
      </div>

      <div className={styles.grid}>
        {classes.map((classItem, index) => (
          <Link
            key={classItem.id}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            href={`/classes/${classItem.id}`}
            className={`${styles.card} ${styles[`card${(index % 6) + 1}`]}`}
            aria-label={`${content.openClass}: ${classItem.title[locale]}`}
          >
            <Image
              src={classItem.image}
              alt={classItem.title[locale]}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 46vw"
              className={styles.image}
            />
            <span className={styles.scrim} aria-hidden="true" />
            <span className={styles.cardContent}>
              <span className={styles.title}>{classItem.title[locale]}</span>
              <span className={styles.meta}>
                <span>
                  <span className={styles.metaLabel}>{content.duration}</span>
                  {classItem.duration[locale]}
                </span>
                <span>
                  <span className={styles.metaLabel}>{content.level}</span>
                  {classItem.level[locale]}
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

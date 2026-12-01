"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/data/classes";
import styles from "./AboutPage.module.css";

registerGsapPlugins();

const team = [
  {
    name: "Olivia Chen",
    role: { en: "Lead Pilates Instructor", ar: "مدربة بيلاتس رئيسية" },
    image: "/images/about/team/olivia-chen.webp",
  },
  {
    name: "David Carter",
    role: { en: "Movement Coach", ar: "مدرب حركة" },
    image: "/images/about/team/david-carter.webp",
  },
  {
    name: "Maya Reed",
    role: { en: "Yoga Instructor", ar: "مدربة يوغا" },
    image: "/images/about/team/maya-reed.avif",
  },
  {
    name: "Emma Wilson",
    role: { en: "Breathwork Guide", ar: "مرشدة تمارين التنفس" },
    image: "/images/about/team/emma-wilson.webp",
  },
  {
    name: "Ethan Walker",
    role: { en: "Reformer Instructor", ar: "مدرب ريفورمر" },
    image: "/images/about/team/ethan-walker.webp",
  },
  {
    name: "Sofia Lane",
    role: { en: "Studio Host", ar: "مضيفة الاستوديو" },
    image: "/images/about/team/sofia-lane.webp",
  },
] as const;

const copy = {
  en: {
    eyebrow: "Sample team profiles",
    title: "Meet the people who guide every practice",
    description:
      "Thoughtful teachers and warm faces make each visit feel personal.",
    imageAlt: (name: string) => `Sample portrait for ${name}`,
  },
  ar: {
    eyebrow: "نماذج تجريبية لملفات الفريق",
    title: "تعرّف على من يرافقونك في كل ممارسة",
    description: "مدربون متفهمون ووجوه ودودة يجعلون كل زيارة أقرب إليك.",
    imageAlt: (name: string) => `صورة تجريبية لـ ${name}`,
  },
} satisfies Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    imageAlt: (name: string) => string;
  }
>;

export function AboutTeam({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const text = copy[locale];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = cardRefs.current.filter(
          (card): card is HTMLDivElement => card !== null,
        );
        gsap.fromTo(
          [headingRef.current, ...cards],
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 76%",
              once: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className={styles.team}
      dir={locale === "ar" ? "rtl" : "ltr"}
      aria-labelledby="about-team-title"
    >
      <div ref={headingRef} className={styles.sectionHeading}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h2 id="about-team-title">{text.title}</h2>
        <p className={styles.sectionDescription}>{text.description}</p>
      </div>
      <div className={styles.teamGrid}>
        {team.map((member, index) => (
          <div
            key={member.name}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className={styles.teamCard}
          >
            <Image
              src={member.image}
              alt={text.imageAlt(member.name)}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1000px) 30vw, 24vw"
            />
            <span className={styles.teamShade} aria-hidden="true" />
            <div className={styles.teamMeta}>
              <h3>{member.name}</h3>
              <p>{member.role[locale]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

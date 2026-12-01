"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import { homeSchedule, scheduleDays, type ScheduleDay } from "@/data/homeSchedule";
import type { Locale } from "@/data/classes";
import styles from "./WeeklyScheduleSection.module.css";

registerGsapPlugins();

export interface WeeklyScheduleCopy {
  title: string;
  description: string;
  dummyLabel: string;
  viewFullSchedule: string;
  instructorLabel: string;
  navigationLabel: string;
}

export function WeeklyScheduleSection({ locale, copy }: { locale: Locale; copy: WeeklyScheduleCopy }) {
  const [activeDay, setActiveDay] = useState<ScheduleDay>("mon");
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const tabsId = useId();

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from([titleRef.current, descriptionRef.current], {
        y: 22,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 75%", once: true },
      });
    });
    return () => motion.revert();
  }, { scope: sectionRef });

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(cardRefs.current.filter(Boolean), {
        y: 24,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
      });
    });
    return () => motion.revert();
  }, { scope: sectionRef, dependencies: [activeDay] });

  const selectedDay = scheduleDays.find((day) => day.id === activeDay)!;
  const items = homeSchedule[activeDay];

  return (
    <section ref={sectionRef} className={styles.scheduleSection} aria-labelledby="weekly-schedule-title">
      <div className={styles.scheduleIntro}>
        <span className={styles.dummyLabel}>{copy.dummyLabel}</span>
        <h2 ref={titleRef} id="weekly-schedule-title">{copy.title}</h2>
        <p ref={descriptionRef}>{copy.description}</p>
      </div>

      <div className={styles.dayTabs} role="tablist" aria-label={copy.navigationLabel}>
        {scheduleDays.map((day) => (
          <button
            key={day.id}
            id={`${tabsId}-${day.id}-tab`}
            type="button"
            role="tab"
            aria-selected={activeDay === day.id}
            aria-controls={`${tabsId}-panel`}
            tabIndex={activeDay === day.id ? 0 : -1}
            className={`${styles.dayTab} ${activeDay === day.id ? styles.activeDayTab : ""}`}
            onClick={() => setActiveDay(day.id)}
          >
            <span className={styles.shortDay}>{day.short[locale]}</span>
            <span className={styles.fullDay}>{day.full[locale]}</span>
          </button>
        ))}
      </div>

      <div
        id={`${tabsId}-panel`}
        role="tabpanel"
        aria-labelledby={`${tabsId}-${activeDay}-tab`}
        className={styles.scheduleCards}
      >
        {items.map((item, index) => (
          <article
            key={item.id}
            ref={(element) => { cardRefs.current[index] = element; }}
            className={styles.scheduleCard}
          >
            <div className={styles.classPhoto}>
              <Image src={item.image} alt="" fill sizes="(max-width: 700px) 7rem, 12rem" />
            </div>
            <div className={styles.classInfo}>
              <p className={styles.classTime}>{item.time}</p>
              <h3>{item.title[locale]}</h3>
              <div className={styles.instructor}>
                <span className={styles.instructorPhoto}>
                  <Image src={item.portrait} alt="" fill sizes="2.5rem" />
                </span>
                <span className={styles.instructorName}>
                  <span className={styles.instructorLabel}>{copy.instructorLabel}</span>
                  <span>{item.instructor}</span>
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className={styles.activeDayText} aria-live="polite">{selectedDay.full[locale]}</p>
      <Link href="/classes" className={styles.fullScheduleButton}>{copy.viewFullSchedule}</Link>
    </section>
  );
}

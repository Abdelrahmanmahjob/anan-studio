"use client";

import type { ClassDetails, Locale } from "@/data/classes";
import { useSectionReveal } from "./useSectionReveal";
import styles from "./ClassDetail.module.css";

export function ClassAboutSection({ details, locale }: { details: ClassDetails; locale: Locale }) {
  const ref = useSectionReveal<HTMLElement>();
  return (
    <section ref={ref} className={styles.aboutSection} aria-labelledby="about-title">
      <h2 id="about-title">{locale === "ar" ? "عن هذه الحصة" : "About This Class"}</h2>
      <p>{details.about[locale]}</p>
    </section>
  );
}

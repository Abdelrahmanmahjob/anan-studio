"use client";

import type { ClassDetails, Locale } from "@/data/classes";
import { useSectionReveal } from "./useSectionReveal";
import styles from "./ClassDetail.module.css";

export function ClassAudienceSection({ details, locale }: { details: ClassDetails; locale: Locale }) {
  const ref = useSectionReveal<HTMLElement>();
  if (!details.audiences.length) return null;
  return (
    <section ref={ref} className={styles.audienceSection} aria-labelledby="audience-title">
      <h2 id="audience-title">{locale === "ar" ? "لمن تناسب هذه الحصة؟" : "Who Is This Class For?"}</h2>
      <div className={styles.audienceGrid}>
        {details.audiences.map((audience, index) => (
          <article
            className={`${styles.audienceCard} ${styles[`audienceCard${index + 1}`]}`}
            key={audience.image}
            style={{ backgroundImage: `linear-gradient(180deg, transparent 30%, var(--color-detail-image-shade) 100%), url("${audience.image}")` }}
            data-reveal-item
          >
            <p>{audience.label[locale]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

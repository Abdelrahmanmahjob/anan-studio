"use client";

import Image from "next/image";
import type { ClassDetails, Locale } from "@/data/classes";
import { useSectionReveal } from "./useSectionReveal";
import styles from "./ClassDetail.module.css";

const benefitIcons = [
  "flexibility.svg",
  "posture.svg",
  "balance.svg",
  "mindful.svg",
  "strength.svg",
  "full-body.svg",
] as const;

export function ClassBenefitsSection({ details, locale }: { details: ClassDetails; locale: Locale }) {
  const ref = useSectionReveal<HTMLElement>();
  const isArabic = locale === "ar";
  return (
    <section ref={ref} className={styles.benefitsSection} aria-labelledby="benefits-title">
      <h2 id="benefits-title">{isArabic ? "ما الذي ستطوره" : "What You’ll Improve"}</h2>
      {details.benefits.length ? (
        <div className={styles.benefitGrid}>
          {details.benefits.map((benefit, index) => (
            <article key={benefit.title.en} className={styles.benefitCard} data-reveal-item>
              <Image
                className={styles.benefitIcon}
                src={`/images/classes/detail/${benefitIcons[index % benefitIcons.length]}`}
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
              />
              <h3>{benefit.title[locale]}</h3>
              <p>{benefit.description[locale]}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.pendingNote}>{isArabic ? "سيتم الإعلان عن تفاصيل الحصة قريبًا." : "Class benefits will be announced soon."}</p>
      )}
    </section>
  );
}

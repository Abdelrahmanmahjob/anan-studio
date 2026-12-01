"use client";

import { Link } from "@/i18n/navigation";
import type { ClassDetails, Locale } from "@/data/classes";
import { useSectionReveal } from "./useSectionReveal";
import styles from "./ClassDetail.module.css";

export function ClassDetailHero({ details, locale }: { details: ClassDetails; locale: Locale }) {
  const introRef = useSectionReveal<HTMLElement>();
  const imageRef = useSectionReveal<HTMLDivElement>();
  const isPending = details.schedulePending;
  const metaLabels = locale === "ar"
    ? ["المدة", "المستوى", "الشدة", "المعدات", "عدد المشاركين"]
    : ["Duration", "Level", "Intensity", "Equipment", "Class Size"];
  const metaValues = [details.duration[locale], details.level[locale], details.intensity[locale], details.equipment[locale], details.classSize[locale]];

  return (
    <>
      <section ref={introRef} className={styles.heroIntro} aria-labelledby="class-title">
        <div className={styles.heroCopy}>
          {details.isSampleContent && (
            <span className={styles.sampleBadge}>
              {locale === "ar" ? "بيانات تجريبية — تستبدل قبل الإطلاق" : "Dummy data — replace before launch"}
            </span>
          )}
          <h1 id="class-title">{details.title[locale]}</h1>
          <p>{details.description[locale]}</p>
          <Link className={styles.bookButton} href="/contact">
            {locale === "ar" ? "احجز هذه الحصة" : "Book This Class"}
          </Link>
        </div>
      </section>
      <div
        ref={imageRef}
        className={styles.heroImage}
        style={{ backgroundImage: `linear-gradient(180deg, transparent 43%, var(--color-detail-image-shade) 100%), url("${details.image}")` }}
        role="img"
        aria-label={details.title[locale]}
      >
        <dl className={styles.heroMeta}>
          {metaLabels.map((label, index) => (
            <div key={label} data-reveal-item>
              <dt>{label}</dt>
              <dd className={isPending ? styles.pendingText : undefined}>{metaValues[index]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

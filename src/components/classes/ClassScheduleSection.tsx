"use client";

import type { ClassDetails, Locale } from "@/data/classes";
import { useSectionReveal } from "./useSectionReveal";
import styles from "./ClassDetail.module.css";

export function ClassScheduleSection({ details, locale }: { details: ClassDetails; locale: Locale }) {
  const ref = useSectionReveal<HTMLElement>();
  const title = locale === "ar" ? "مواعيد الحصص" : "Class Schedule Preview";
  return (
    <section ref={ref} className={styles.scheduleSection} aria-labelledby="schedule-title">
      <div className={styles.sectionHeadingRow}>
        <h2 id="schedule-title">{title}</h2>
        <span className={styles.textLink}>{locale === "ar" ? "الجدول الكامل" : "Full Schedule"}</span>
      </div>
      {details.schedule.length ? (
        <div className={styles.scheduleGrid}>
          {details.schedule.map((session) => (
            <article className={styles.scheduleCard} key={`${session.day.en}-${session.time}`} data-reveal-item>
              <p className={styles.scheduleDay}>{session.day[locale]}</p>
              <p className={styles.scheduleTime}>{session.time}</p>
              <span className={styles.levelPill}>{session.level[locale]}</span>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.pendingNote}>{locale === "ar" ? "بيانات تجريبية — لم تُضف مواعيد مؤكدة لهذه الحصة." : "Dummy schedule data — confirmed class times have not been provided."}</p>
      )}
    </section>
  );
}

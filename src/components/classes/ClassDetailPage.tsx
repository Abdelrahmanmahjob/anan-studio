import type { ClassDetails, Locale } from "@/data/classes";
import { ClassAboutSection } from "./ClassAboutSection";
import { ClassAudienceSection } from "./ClassAudienceSection";
import { ClassBenefitsSection } from "./ClassBenefitsSection";
import { ClassDetailHero } from "./ClassDetailHero";
import { ClassScheduleSection } from "./ClassScheduleSection";
import styles from "./ClassDetail.module.css";

export function ClassDetailPage({ details, locale }: { details: ClassDetails; locale: Locale }) {
  return (
    <main className={styles.classDetailPage}>
      <ClassDetailHero details={details} locale={locale} />
      <ClassAboutSection details={details} locale={locale} />
      <ClassBenefitsSection details={details} locale={locale} />
      <ClassScheduleSection details={details} locale={locale} />
      <ClassAudienceSection details={details} locale={locale} />
    </main>
  );
}

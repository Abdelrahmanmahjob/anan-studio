import { getTranslations, setRequestLocale } from "next-intl/server";
import { ClassesSection } from "@/components/home/ClassesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { QuoteSection } from "@/components/home/QuoteSection";
import { WeeklyScheduleSection } from "@/components/home/WeeklyScheduleSection";
import { Gallery } from "@/components/home/Gallery";
import { Features } from "@/components/home/Features";
import { MembershipSection } from "@/components/home/MembershipSection";
import { FAQSection } from "@/components/home/FAQSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <main>
      <HeroSection
        locale={locale}
        labels={[t("home.hero.labelOne"), t("home.hero.labelTwo"), t("home.hero.labelThree")]}
      />
      <ClassesSection
        locale={locale}
        title={t("home.classes.title")}
        description={t("home.classes.description")}
        items={[
          t("home.classes.reformer"),
          t("home.classes.breathwork"),
          t("home.classes.mat"),
          t("home.classes.yoga"),
          t("home.classes.private"),
        ]}
      />
      <QuoteSection
        copy={{
          eyebrow: t("home.quote.eyebrow"),
          lineOne: t("home.quote.lineOne"),
          lineTwo: t("home.quote.lineTwo"),
          lineTwoEnd: t("home.quote.lineTwoEnd"),
          lineThree: t("home.quote.lineThree"),
          lineFourBefore: t("home.quote.lineFourBefore"),
          lineFourAfter: t("home.quote.lineFourAfter"),
        }}
      />
      <WeeklyScheduleSection
        locale={locale as "en" | "ar"}
        copy={{
          title: t("home.schedule.title"),
          description: t("home.schedule.description"),
          dummyLabel: t("home.schedule.dummyLabel"),
          viewFullSchedule: t("home.schedule.viewFullSchedule"),
          instructorLabel: t("home.schedule.instructorLabel"),
          navigationLabel: t("home.schedule.navigationLabel"),
        }}
      />
      <Gallery />
      <Features />
      <MembershipSection />
      <FAQSection
        isArabic={locale === "ar"}
        title={t("home.faq.title")}
        description={t("home.faq.description")}
        dummyLabel={t("home.faq.dummyLabel")}
        items={[
          { question: t("home.faq.questionOne"), answer: t("home.faq.answerOne") },
          { question: t("home.faq.questionTwo"), answer: t("home.faq.answerTwo") },
          { question: t("home.faq.questionThree"), answer: t("home.faq.answerThree") },
          { question: t("home.faq.questionFour"), answer: t("home.faq.answerFour") },
        ]}
      />
    </main>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ClassesGrid } from "@/components/classes/ClassesGrid";
import { ClassesHero } from "@/components/classes/ClassesHero";
import { classIds, classes, type Locale } from "@/data/classes";

const pageCopy = {
  en: {
    title: "Classes | Anan Studio",
    description:
      "Explore Pilates and mindful movement classes at Anan Studio, with details for each practice.",
  },
  ar: {
    title: "الحصص | أنان ستوديو",
    description: "اكتشف حصص البيلاتس والحركة الواعية في أنان ستوديو.",
  },
} satisfies Record<Locale, { title: string; description: string }>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") return {};
  return pageCopy[locale];
}

export default async function ClassesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  setRequestLocale(locale);

  return (
    <main>
      <ClassesHero locale={locale} />
      <ClassesGrid
        locale={locale}
        classes={classIds.map((id) => classes[id])}
      />
    </main>
  );
}

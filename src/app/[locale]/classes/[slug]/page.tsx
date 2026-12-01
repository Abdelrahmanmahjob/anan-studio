import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ClassDetailPage } from "@/components/classes/ClassDetailPage";
import { classIds, getClassDetails, type Locale } from "@/data/classes";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => classIds.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const details = getClassDetails(slug);
  if (!details || (locale !== "en" && locale !== "ar")) return {};
  return { title: `${details.title[locale as Locale]} | Anan Studio`, description: details.description[locale as Locale] };
}

export default async function ClassDetailsRoute({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  setRequestLocale(locale);
  const details = getClassDetails(slug);
  if (!details) notFound();

  return <ClassDetailPage details={details} locale={locale} />;
}

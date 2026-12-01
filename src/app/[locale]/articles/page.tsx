import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArticlesGrid } from "@/components/articles/ArticlesGrid";
import { articles } from "@/data/articles";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return locale === "ar"
    ? { title: "المقالات | أنان ستوديو", description: "اقرأ مقالات إرشادية عن البيلاتس والحركة الواعية والعافية." }
    : { title: "Articles | Anan Studio", description: "Read studio articles about Pilates, mindful movement, and wellbeing." };
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <ArticlesGrid articles={articles} />;
}

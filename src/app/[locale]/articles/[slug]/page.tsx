import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/articles/ArticleDetail";
import { articles, getArticle } from "@/data/articles";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.title[locale]} | Anan Studio`,
    description: article.excerpt[locale],
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const article = getArticle(slug);
  if (!article) notFound();
  setRequestLocale(locale);

  return <ArticleDetail article={article} />;
}

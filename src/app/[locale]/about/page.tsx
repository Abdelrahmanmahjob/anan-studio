import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutStatement } from "@/components/about/AboutStatement";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutTeam } from "@/components/about/AboutTeam";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/data/classes";

const metadata = {
  en: {
    title: "About Anan Studio",
    description:
      "Get to know Anan Studio: a welcoming space for thoughtful Pilates and mindful movement.",
  },
  ar: {
    title: "عن أنان ستوديو",
    description: "تعرّف على أنان ستوديو، مساحة ترحب بممارسة البيلاتس والحركة الواعية.",
  },
} satisfies Record<Locale, Metadata>;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return metadata[locale];
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main>
      <AboutHero locale={locale} />
      <AboutStory locale={locale} />
      <AboutStatement locale={locale} />
      <AboutValues locale={locale} />
      <AboutTeam locale={locale} />
    </main>
  );
}

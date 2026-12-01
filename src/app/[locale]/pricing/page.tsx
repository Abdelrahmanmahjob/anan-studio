import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PricingPage as PricingContent } from "@/components/pricing/PricingPage";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return locale === "ar"
    ? { title: "الأسعار والعضويات | أنان ستوديو", description: "اكتشف باقات الحصص والعضويات والتدريب الخاص في أنان ستوديو." }
    : { title: "Pricing & Memberships | Anan Studio", description: "Explore class packs, studio memberships, and private training at Anan Studio." };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <PricingContent />;
}

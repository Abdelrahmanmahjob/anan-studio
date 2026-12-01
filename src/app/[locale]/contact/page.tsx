import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactPage as ContactContent } from "@/components/contact/ContactPage";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return locale === "ar"
    ? { title: "تواصل معنا | أنان ستوديو", description: "تواصل مع فريق أنان ستوديو للاستفسار عن الحصص والعضويات." }
    : { title: "Get in Touch | Anan Studio", description: "Contact Anan Studio with questions about classes, memberships, and private sessions." };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <ContactContent />;
}

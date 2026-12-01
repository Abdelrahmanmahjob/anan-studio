import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteCTA } from "@/components/layout/SiteCTA";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { routing } from "@/i18n/routing";
import "../globals.css";

/* ── Font Loading (Self-Hosted Local WOFF2 Variable Fonts) ── */
const inter = localFont({
  src: "../../fonts/inter-latin.woff2",
  weight: "300 700",
  variable: "--font-inter",
  display: "swap",
});

const playfair = localFont({
  src: "../../fonts/playfair-latin.woff2",
  weight: "400 800",
  variable: "--font-playfair",
  display: "swap",
});

const notoKufi = localFont({
  src: "../../fonts/noto-kufi-arabic.woff2",
  weight: "300 700",
  variable: "--font-noto-kufi",
  display: "swap",
});

/* ── Static Params for Build ── */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* ── Metadata ── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return {
    title: messages.metadata.title,
    description: messages.metadata.description,
    openGraph: {
      title: messages.metadata.title,
      description: messages.metadata.description,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      siteName: "Anan Studio",
    },
  };
}

/* ── Locale Layout ── */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${playfair.variable} ${notoKufi.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <SiteHeader
            locale={locale}
            labels={{
              home: t("nav.home"),
              classes: t("nav.classes"),
              about: t("nav.about"),
              pricing: t("nav.pricing"),
              contact: t("nav.contact"),
              articles: t("nav.articles"),
              bookClass: t("nav.bookClass"),
              exploreClasses: t("home.hero.cta"),
              language: t("language.switchTo"),
              openMenu: locale === "ar" ? "فتح القائمة" : "Open navigation",
              closeMenu: locale === "ar" ? "إغلاق القائمة" : "Close navigation",
              navigation:
                locale === "ar" ? "التنقل الرئيسي" : "Main navigation",
            }}
          />
          {children}
          <SiteCTA
            isArabic={locale === "ar"}
            title={t("home.globalCta.title")}
            description={t("home.globalCta.description")}
            buttonLabel={t("nav.bookClass")}
          />
          <SiteFooter
            isArabic={locale === "ar"}
            tagline={t("footer.tagline")}
            navigationLabel={t("footer.navigationLabel")}
            rights={t("footer.rights")}
            links={[
              { href: "/", label: t("nav.home") },
              { href: "/classes", label: t("nav.classes") },
              { href: "/about", label: t("nav.about") },
              { href: "/pricing", label: t("nav.pricing") },
              { href: "/contact", label: t("nav.contact") },
              { href: "/articles", label: t("nav.articles") },
            ]}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

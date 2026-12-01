export type Locale = "en" | "ar";

export type TextDirection = "ltr" | "rtl";

export interface NavLinkItem {
  key: string;
  href: string;
}

export interface LocalizedPageProps {
  params: Promise<{ locale: string }>;
}

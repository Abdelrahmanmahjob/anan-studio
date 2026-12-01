import type { ReactNode } from "react";

/**
 * Root Layout — Minimal shell for next-intl.
 * The [locale]/layout.tsx handles <html>, <body>, fonts, and i18n providers.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}

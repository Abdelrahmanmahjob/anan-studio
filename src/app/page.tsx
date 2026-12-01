import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

/**
 * Root page — redirects to the default locale.
 * With localePrefix "as-needed", the middleware handles this,
 * but this ensures a fallback for direct "/" access.
 */
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}

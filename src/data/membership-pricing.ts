import type { Locale } from "@/data/classes";

export const membershipPricing: Record<Locale, {
  classPack: string;
  monthly: string;
  privateSession: string;
  currency: string;
  monthlySuffix: string;
}> = {
  en: {
    classPack: "150",
    monthly: "139",
    privateSession: "70",
    currency: "SAR",
    monthlySuffix: "/mo",
  },
  ar: {
    classPack: "١٥٠",
    monthly: "١٣٩",
    privateSession: "٧٠",
    currency: "ريال",
    monthlySuffix: "/شهريًا",
  },
};

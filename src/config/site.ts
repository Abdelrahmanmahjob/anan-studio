/**
 * Anan Studio — Site Configuration
 * Centralized site-wide constants.
 */

export const siteConfig = {
  name: "Anan Studio",
  nameAr: "أنان ستوديو",
  description:
    "Experience premium Pilates and wellness at Anan Studio. Discover our classes, expert instructors, and a mindful approach to movement, strength, and balance.",
  descriptionAr:
    "اكتشف تجربة البيلاتس والعافية المتميزة في أنان ستوديو. تعرّف على حصصنا ومدربينا المتخصصين ونهجنا الواعي في الحركة والقوة والتوازن.",
  url: "https://anan.studio",
  logo: "/anan-studio-logo.png",
} as const;

export const navLinks = [
  { key: "home", href: "/" },
  { key: "classes", href: "/classes" },
  { key: "about", href: "/about" },
  { key: "pricing", href: "/pricing" },
  { key: "contact", href: "/contact" },
  { key: "articles", href: "/articles" },
] as const;

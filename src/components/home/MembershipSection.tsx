"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useRef } from "react";
import { membershipPricing } from "@/data/membership-pricing";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./MembershipSection.module.css";

registerGsapPlugins();

interface MembershipCopy {
  dummyLabel: string;
  heading: string;
  description: string;
  classPackLabel: string;
  classPackName: string;
  monthlyLabel: string;
  unlimitedName: string;
  monthlySuffix: string;
  currency: string;
  images: string[];
}

const copy: Record<"en" | "ar", MembershipCopy> = {
  en: {
    dummyLabel: "Sample membership prices — dummy data",
    heading: "Membership",
    description: "Choose the option that works best for your lifestyle.",
    classPackLabel: "Class Pack",
    classPackName: "10 Class Pack",
    monthlyLabel: "Monthly Membership",
    unlimitedName: "Unlimited Classes",
    monthlySuffix: "/mo",
    currency: membershipPricing.en.currency,
    images: [
      "/images/home/membership/membership-detail-01.webp",
      "/images/home/membership/membership-detail-02.webp",
      "/images/home/membership/membership-detail-03.webp",
    ],
  },
  ar: {
    dummyLabel: "أسعار عضوية تجريبية — بيانات افتراضية",
    heading: "العضويات",
    description: "اختر الخيار الأنسب لأسلوب حياتك.",
    classPackLabel: "باقة حصص",
    classPackName: "باقة 10 حصص",
    monthlyLabel: "عضوية شهرية",
    unlimitedName: "حصص غير محدودة",
    monthlySuffix: "/شهريًا",
    currency: membershipPricing.ar.currency,
    images: [
      "/images/home/membership/membership-detail-01.webp",
      "/images/home/membership/membership-detail-02.webp",
      "/images/home/membership/membership-detail-03.webp",
    ],
  },
};

interface OfferCardProps {
  category: string;
  title: string;
  price: string;
  currency: string;
  suffix?: string;
  variant: "classPack" | "monthlyFeatured" | "monthlyRepeat";
  hidden?: boolean;
  isArabic: boolean;
  animationRef: (element: HTMLElement | null) => void;
}

function OfferCard({ category, title, price, currency, suffix, variant, hidden = false, isArabic, animationRef }: OfferCardProps) {
  return (
    <article
      ref={animationRef}
      className={`${styles.offerCard} ${styles[variant]}`}
      aria-hidden={hidden || undefined}
    >
      <div className={styles.offerText}>
        <span className={styles.offerCategory}>{category}</span>
        <h3 className={styles.offerTitle}>{title}</h3>
      </div>
      <p className={styles.price}>
        {isArabic ? (
          <>
            <span>{price}</span>
            <span className={styles.currency}>{currency}</span>
          </>
        ) : (
          <>
            <span className={styles.currency}>{currency}</span>
            <span>{price}</span>
          </>
        )}
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </p>
    </article>
  );
}

export function MembershipSection() {
  const locale = useLocale();
  const language = locale === "ar" ? "ar" : "en";
  const isArabic = language === "ar";
  const content = copy[language];
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const visualRefs = useRef<Array<HTMLElement | null>>([]);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const elements = [headingRef.current, descriptionRef.current, ...visualRefs.current].filter(Boolean);
      gsap.from(elements, {
        y: 24,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 75%", once: true },
      });
    });

    return () => motion.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className={styles.membershipSection}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="membership-title"
    >
      <div className={styles.membershipGrid}>
        <div className={styles.intro}>
          <span className={styles.dummyLabel}>{content.dummyLabel}</span>
          <h2 ref={headingRef} id="membership-title">{content.heading}</h2>
          <p ref={descriptionRef}>{content.description}</p>
        </div>

        <OfferCard
          category={content.classPackLabel}
          title={content.classPackName}
          price={membershipPricing[language].classPack}
          currency={content.currency}
          variant="classPack"
          isArabic={isArabic}
          animationRef={(element) => { visualRefs.current[0] = element; }}
        />

        <OfferCard
          category={content.monthlyLabel}
          title={content.unlimitedName}
          price={membershipPricing[language].monthly}
          currency={content.currency}
          suffix={content.monthlySuffix}
          variant="monthlyFeatured"
          isArabic={isArabic}
          animationRef={(element) => { visualRefs.current[1] = element; }}
        />

        <div
          ref={(element) => { visualRefs.current[2] = element; }}
          className={`${styles.photo} ${styles.photoWide}`}
          aria-hidden="true"
        >
          <Image
            src={content.images[0]}
            alt=""
            fill
            sizes="(max-width: 700px) 90vw, 42vw"
            onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}
          />
        </div>

        <div
          ref={(element) => { visualRefs.current[3] = element; }}
          className={`${styles.photo} ${styles.photoLeft}`}
          aria-hidden="true"
        >
          <Image
            src={content.images[1]}
            alt=""
            fill
            sizes="(max-width: 700px) 90vw, 42vw"
            onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}
          />
        </div>

        <OfferCard
          category={content.monthlyLabel}
          title={content.unlimitedName}
          price={membershipPricing[language].monthly}
          currency={content.currency}
          suffix={content.monthlySuffix}
          variant="monthlyRepeat"
          hidden
          isArabic={isArabic}
          animationRef={(element) => { visualRefs.current[4] = element; }}
        />

        <div
          ref={(element) => { visualRefs.current[5] = element; }}
          className={`${styles.photo} ${styles.photoRight}`}
          aria-hidden="true"
        >
          <Image
            src={content.images[2]}
            alt=""
            fill
            sizes="(max-width: 700px) 90vw, 42vw"
            onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}
          />
        </div>
      </div>
    </section>
  );
}

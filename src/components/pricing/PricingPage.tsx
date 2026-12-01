"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useRef } from "react";
import { membershipPricing } from "@/data/membership-pricing";
import type { Locale } from "@/data/classes";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./PricingPage.module.css";

registerGsapPlugins();

const content = {
  en: {
    title: "Flexible Memberships for Every Routine",
    description:
      "Choose the membership or class pass that fits your lifestyle and schedule.",
    sample: "Sample prices — dummy data",
    plans: [
      {
        category: "Class Pack",
        title: "10 Class Pack",
        detail:
          "Perfect for a flexible routine. Use your sessions whenever you’re ready to practice.",
      },
      {
        category: "Monthly Membership",
        title: "Unlimited Classes",
        detail:
          "Enjoy unlimited access to all scheduled classes with the flexibility to practice whenever it suits you.",
      },
      {
        category: "Private Training",
        title: "1-on-1 Sessions",
        detail:
          "Receive personalized guidance and tailored workouts designed around your individual goals.",
      },
    ],
    includedTitle: "Everything Included in Your Membership",
    benefits: [
      "Unlimited Booking",
      "Priority Access",
      "Exclusive Discounts",
      "Flexible Schedule",
      "Supportive Community",
    ],
    studioAlt: "A calm Pilates studio prepared for a mindful practice",
  },
  ar: {
    title: "عضويات مرنة تناسب روتينك اليومي",
    description: "اختر العضوية أو باقة الحصص التي تناسب أسلوب حياتك وجدولك.",
    sample: "أسعار تجريبية — بيانات افتراضية",
    plans: [
      {
        category: "باقة حصص",
        title: "باقة 10 حصص",
        detail: "خيار مرن لروتينك، استخدم حصصك عندما تكون مستعدًا للممارسة.",
      },
      {
        category: "عضوية شهرية",
        title: "حصص غير محدودة",
        detail:
          "استمتع بإمكانية حضور الحصص المجدولة ومرونة الممارسة في الوقت المناسب لك.",
      },
      {
        category: "تدريب خاص",
        title: "جلسات فردية",
        detail: "إرشاد شخصي وتمارين مصممة بما يناسب أهدافك الفردية.",
      },
    ],
    includedTitle: "مزايا عضويتك",
    benefits: [
      "حجز غير محدود",
      "أولوية الوصول",
      "خصومات حصرية",
      "جدول مرن",
      "مجتمع داعم",
    ],
    studioAlt: "استوديو بيلاتس هادئ ومجهز لممارسة واعية",
  },
} satisfies Record<
  Locale,
  {
    title: string;
    description: string;
    sample: string;
    plans: { category: string; title: string; detail: string }[];
    includedTitle: string;
    benefits: string[];
    studioAlt: string;
  }
>;

const amountKeys = ["classPack", "monthly", "privateSession"] as const;
const images = [
  "/images/home/membership/membership-detail-03.webp",
  "/images/home/membership/membership-detail-03.webp",
];

export function PricingPage() {
  const currentLocale = useLocale();
  const locale: Locale = currentLocale === "ar" ? "ar" : "en";
  const isArabic = locale === "ar";
  const copy = content[locale];
  const pageRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const cardsRef = useRef<Array<HTMLElement | null>>([]);
  const benefitRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const responsive = gsap.matchMedia();
      responsive.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from([headingRef.current, ...cardsRef.current].filter(Boolean), {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: pageRef.current,
            start: "top 78%",
            once: true,
          },
        });

        if (benefitRef.current) {
          gsap.from(benefitRef.current.querySelectorAll(".pricing-reveal"), {
            y: 22,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: benefitRef.current,
              start: "top 78%",
              once: true,
            },
          });
        }
      });
      return () => responsive.revert();
    },
    { scope: pageRef },
  );

  return (
    <main className={styles.page} ref={pageRef} dir={isArabic ? "rtl" : "ltr"}>
      <section className={styles.plansSection} aria-labelledby="pricing-title">
        <div className={styles.plansInner}>
          <header className={styles.heading}>
            <span className={styles.sampleLabel}>{copy.sample}</span>
            <h1 id="pricing-title" ref={headingRef}>
              {copy.title}
            </h1>
            <p>{copy.description}</p>
          </header>
          <div className={styles.plansGrid}>
            {copy.plans.map((plan, index) => {
              const price = membershipPricing[locale][amountKeys[index]];
              const isFeatured = index === 1;
              return (
                <article
                  className={`${styles.planCard} ${isFeatured ? styles.featured : ""}`}
                  key={plan.category}
                  ref={(element) => {
                    cardsRef.current[index] = element;
                  }}
                >
                  <div className={styles.planCopy}>
                    <span className={styles.planCategory}>{plan.category}</span>
                    <h2>{plan.title}</h2>
                    <p>{plan.detail}</p>
                  </div>
                  <p className={styles.price}>
                    {isArabic ? (
                      <>
                        <span>{price}</span>
                        <span className={styles.currency}>
                          {membershipPricing[locale].currency}
                        </span>
                        {index === 1 && (
                          <span className={styles.suffix}>
                            {membershipPricing[locale].monthlySuffix}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className={styles.currency}>
                          {membershipPricing[locale].currency}
                        </span>
                        <span>{price}</span>
                        {index === 1 && (
                          <span className={styles.suffix}>
                            {membershipPricing[locale].monthlySuffix}
                          </span>
                        )}
                      </>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className={styles.includedSection}
        ref={benefitRef}
        aria-labelledby="included-title"
      >
        <Image
          className={styles.backdrop}
          src={images[0]}
          alt=""
          fill
          sizes="100vw"
        />
        <div className={styles.backdropShade} />
        <div className={styles.includedCard}>
          <div className={`${styles.includedCopy} pricing-reveal`}>
            <h2 id="included-title">{copy.includedTitle}</h2>
            <ul>
              {copy.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <div className={`${styles.includedPhoto} pricing-reveal`}>
            <Image
              src={images[1]}
              alt={copy.studioAlt}
              fill
              sizes="(max-width: 700px) 80vw, 26vw"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

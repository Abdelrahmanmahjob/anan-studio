"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { type FormEvent, useRef, useState } from "react";
import type { Locale } from "@/data/classes";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./ContactPage.module.css";

registerGsapPlugins();

const copy = {
  en: {
    title: "GET IN TOUCH",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    phonePlaceholder: "+966",
    messagePlaceholder: "How can we help?",
    submit: "Send Message",
    sent: "This form is a preview and is not connected to a studio inbox yet.",
    contactTitle: "Questions or bookings?",
    contactDescription:
      "Use the form above to ask about classes, memberships, or private sessions.",
    visitTitle: "Planning your first visit?",
    visitDescription:
      "Send us a message and our team can share the latest studio details with you.",
    photoAlt: "A welcoming Anan Studio team member ready to help",
  },
  ar: {
    title: "تواصل معنا",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    message: "رسالتك",
    namePlaceholder: "اكتب اسمك",
    emailPlaceholder: "you@example.com",
    phonePlaceholder: "+966",
    messagePlaceholder: "كيف يمكننا مساعدتك؟",
    submit: "إرسال الرسالة",
    sent: "هذا النموذج للمعاينة ولم يتم ربطه ببريد الاستوديو بعد.",
    contactTitle: "للاستفسارات والحجز",
    contactDescription:
      "استخدم النموذج أعلاه للاستفسار عن الحصص أو العضويات أو الجلسات الخاصة.",
    visitTitle: "تخطط لزيارتك الأولى؟",
    visitDescription: "أرسل لنا رسالة وسيشاركك فريقنا أحدث معلومات الاستوديو.",
    photoAlt: "عضوة من فريق أنان ستوديو مستعدة للمساعدة",
  },
} satisfies Record<Locale, Record<string, string>>;

export function ContactPage() {
  const currentLocale = useLocale();
  const locale: Locale = currentLocale === "ar" ? "ar" : "en";
  const isArabic = locale === "ar";
  const text = copy[locale];
  const pageRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const formCardRef = useRef<HTMLDivElement | null>(null);
  const infoRef = useRef<HTMLElement | null>(null);
  const [notice, setNotice] = useState("");

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.fromTo(
          titleRef.current,
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65 },
        );
        intro.fromTo(
          formCardRef.current,
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
          "-=0.35",
        );

        if (infoRef.current) {
          gsap.from(infoRef.current.querySelectorAll(".contact-info-card"), {
            y: 22,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: infoRef.current,
              start: "top 80%",
              once: true,
            },
          });
        }
      });
      return () => media.revert();
    },
    { scope: pageRef },
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(text.sent);
  }

  return (
    <main ref={pageRef} className={styles.page} dir={isArabic ? "rtl" : "ltr"}>
      <section className={styles.hero} aria-labelledby="contact-title">
        <Image
          className={styles.backgroundImage}
          src="/images/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.backgroundShade} aria-hidden="true" />
        <div className={styles.heroContent}>
          <h1 id="contact-title" ref={titleRef}>
            {text.title}
          </h1>
          <div className={styles.formCard} ref={formCardRef}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="contact-name">{text.name}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={text.namePlaceholder}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-email">{text.email}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={text.emailPlaceholder}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-phone">{text.phone}</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={text.phonePlaceholder}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-message">{text.message}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder={text.messagePlaceholder}
                  rows={3}
                  required
                />
              </div>
              <button className={styles.submitButton} type="submit">
                {text.submit}
              </button>
              <p className={styles.formNotice} aria-live="polite">
                {notice}
              </p>
            </form>
            <div className={styles.portrait}>
              <Image
                src="/images/contact/contact-img.webp"
                alt={text.photoAlt}
                fill
                sizes="(max-width: 700px) 85vw, 28vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        ref={infoRef}
        className={styles.infoSection}
        aria-label={isArabic ? "معلومات التواصل" : "Contact information"}
      >
        <article className={`${styles.infoCard} contact-info-card`}>
          <span className={styles.infoEyebrow}>
            {isArabic ? "أنان ستوديو" : "ANAN STUDIO"}
          </span>
          <h2>{text.contactTitle}</h2>
          <p>{text.contactDescription}</p>
        </article>
        <article
          className={`${styles.infoCard} ${styles.darkCard} contact-info-card`}
        >
          <span className={styles.infoEyebrow}>
            {isArabic ? "نرحب بك" : "WE’RE HERE TO HELP"}
          </span>
          <h2>{text.visitTitle}</h2>
          <p>{text.visitDescription}</p>
        </article>
      </section>
    </main>
  );
}

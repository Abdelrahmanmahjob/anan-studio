import type { Locale } from "@/data/classes";

export type ScheduleDay = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export interface HomeScheduleItem {
  id: string;
  time: string;
  title: Record<Locale, string>;
  instructor: string;
  image: string;
  portrait: string;
}

export const scheduleDays: {
  id: ScheduleDay;
  short: Record<Locale, string>;
  full: Record<Locale, string>;
}[] = [
  {
    id: "mon",
    short: { en: "Mon", ar: "اثنين" },
    full: { en: "Monday", ar: "الاثنين" },
  },
  {
    id: "tue",
    short: { en: "Tue", ar: "ثلاثاء" },
    full: { en: "Tuesday", ar: "الثلاثاء" },
  },
  {
    id: "wed",
    short: { en: "Wed", ar: "أربعاء" },
    full: { en: "Wednesday", ar: "الأربعاء" },
  },
  {
    id: "thu",
    short: { en: "Thu", ar: "خميس" },
    full: { en: "Thursday", ar: "الخميس" },
  },
  {
    id: "fri",
    short: { en: "Fri", ar: "جمعة" },
    full: { en: "Friday", ar: "الجمعة" },
  },
  {
    id: "sat",
    short: { en: "Sat", ar: "سبت" },
    full: { en: "Saturday", ar: "السبت" },
  },
  {
    id: "sun",
    short: { en: "Sun", ar: "أحد" },
    full: { en: "Sunday", ar: "الأحد" },
  },
];

const instructorPortraits = [
  "/images/classes/detail/audience-beginners.webp",
  "/images/classes/detail/audience-posture-core.webp",
  "/images/classes/detail/audience-mobility.webp",
  "/images/classes/detail/audience-low-impact.webp",
];

const classImages = {
  reformer: "/images/classes/reformer-pilates.webp",
  breathwork: "/images/classes/breathwork.webp",
  mat: "/images/classes/mat-pilates.webp",
  yoga: "/images/classes/yoga-flow.webp",
  private: "/images/classes/private-sessions.webp",
  mobility: "/images/classes/detail/audience-low-impact.webp",
};

const classNames = {
  reformer: { en: "Reformer Pilates", ar: "بيلاتس ريفورمر" },
  breathwork: { en: "Breathwork", ar: "تمارين التنفس" },
  mat: { en: "Mat Pilates", ar: "بيلاتس على الحصيرة" },
  yoga: { en: "Yoga Flow", ar: "تدفق اليوغا" },
  private: { en: "Private Session", ar: "جلسة خاصة" },
  mobility: { en: "Mobility & Recovery", ar: "المرونة والتعافي" },
};

const instructorNames = [
  "Emma Wilson",
  "Isabella Hayes",
  "Ethan Walker",
  "Sofia Martin",
  "Noah Bennett",
  "Maya Collins",
  "Liam Parker",
];

const dailyClasses: Record<
  ScheduleDay,
  { time: string; classId: keyof typeof classNames }[]
> = {
  mon: [
    { time: "7:30 AM", classId: "reformer" },
    { time: "8:00 AM", classId: "mat" },
    { time: "10:30 AM", classId: "mobility" },
  ],
  tue: [
    { time: "8:00 AM", classId: "yoga" },
    { time: "12:00 PM", classId: "breathwork" },
    { time: "5:30 PM", classId: "reformer" },
  ],
  wed: [
    { time: "9:30 AM", classId: "mobility" },
    { time: "11:00 AM", classId: "mat" },
    { time: "6:00 PM", classId: "private" },
  ],
  thu: [
    { time: "7:00 AM", classId: "reformer" },
    { time: "1:00 PM", classId: "breathwork" },
    { time: "6:30 PM", classId: "yoga" },
  ],
  fri: [
    { time: "8:30 AM", classId: "mat" },
    { time: "10:00 AM", classId: "private" },
    { time: "4:30 PM", classId: "mobility" },
  ],
  sat: [
    { time: "9:00 AM", classId: "yoga" },
    { time: "11:00 AM", classId: "reformer" },
    { time: "2:00 PM", classId: "breathwork" },
  ],
  sun: [
    { time: "8:00 AM", classId: "mat" },
    { time: "10:30 AM", classId: "mobility" },
    { time: "5:00 PM", classId: "private" },
  ],
};

export const homeSchedule: Record<ScheduleDay, HomeScheduleItem[]> =
  Object.fromEntries(
    scheduleDays.map(({ id: day }, dayIndex) => [
      day,
      dailyClasses[day].map(({ time, classId }, classIndex) => ({
        id: `${day}-${classId}`,
        time,
        title: classNames[classId],
        instructor:
          instructorNames[(dayIndex + classIndex) % instructorNames.length],
        image: classImages[classId],
        portrait:
          instructorPortraits[
            (dayIndex + classIndex) % instructorPortraits.length
          ],
      })),
    ]),
  ) as Record<ScheduleDay, HomeScheduleItem[]>;

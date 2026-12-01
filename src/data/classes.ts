export const classIds = [
  "reformer-pilates",
  "breathwork",
  "mat-pilates",
  "yoga-flow",
  "private-sessions",
  "mobility-recovery",
] as const;

export type ClassId = (typeof classIds)[number];
export type Locale = "en" | "ar";

type Localized<T> = Record<Locale, T>;

export interface ClassBenefit {
  title: Localized<string>;
  description: Localized<string>;
}

export interface ClassSession {
  day: Localized<string>;
  time: string;
  level: Localized<string>;
}

export interface ClassDetails {
  id: ClassId;
  isSampleContent: boolean;
  title: Localized<string>;
  description: Localized<string>;
  image: string;
  duration: Localized<string>;
  level: Localized<string>;
  intensity: Localized<string>;
  equipment: Localized<string>;
  classSize: Localized<string>;
  schedule: ClassSession[];
  about: Localized<string>;
  benefits: ClassBenefit[];
  audiences: { label: Localized<string>; image: string }[];
  schedulePending: boolean;
}

interface DummyClassData {
  duration: Localized<string>;
  level: Localized<string>;
  intensity: Localized<string>;
  equipment: Localized<string>;
  classSize: Localized<string>;
  sessions: { day: Localized<string>; time: string; level: Localized<string> }[];
  about: Localized<string>;
  benefits: ClassBenefit[];
  audiences: Localized<string>[];
}

const audienceImages = [
  "/images/classes/detail/audience-beginners.webp",
  "/images/classes/detail/audience-posture-core.webp",
  "/images/classes/detail/audience-mobility.webp",
  "/images/classes/detail/audience-low-impact.webp",
];

function dummyClassData(data: DummyClassData) {
  return {
    isSampleContent: true,
    duration: data.duration,
    level: data.level,
    intensity: data.intensity,
    equipment: data.equipment,
    classSize: data.classSize,
    schedule: data.sessions,
    about: data.about,
    benefits: data.benefits,
    audiences: data.audiences.map((label, index) => ({ label, image: audienceImages[index] })),
    schedulePending: false,
  };
}

function dummyBenefit(enTitle: string, arTitle: string, enDescription: string, arDescription: string): ClassBenefit {
  return { title: { en: enTitle, ar: arTitle }, description: { en: enDescription, ar: arDescription } };
}

export const classes: Record<ClassId, ClassDetails> = {
  "reformer-pilates": {
    id: "reformer-pilates",
    ...dummyClassData({
      duration: { en: "50 Minutes", ar: "٥٠ دقيقة" },
      level: { en: "All Levels", ar: "جميع المستويات" },
      intensity: { en: "Moderate", ar: "متوسطة" },
      equipment: { en: "Reformer Machine", ar: "جهاز الريفورمر" },
      classSize: { en: "Up to 10 Participants", ar: "حتى ١٠ مشاركين" },
      sessions: [
        { day: { en: "Monday", ar: "الاثنين" }, time: "10:30 AM", level: { en: "Intermediate", ar: "متوسط" } },
        { day: { en: "Wednesday", ar: "الأربعاء" }, time: "9:30 AM", level: { en: "Beginner", ar: "مبتدئ" } },
      ],
      about: {
        en: "This sample Reformer Pilates class combines spring-assisted resistance with controlled sequences on the reformer. The practice moves through the legs, arms, and core, with options to adjust each movement. Use this placeholder description until the studio's final class copy is ready.",
        ar: "تجمع هذه الحصة التجريبية لبيلاتس ريفورمر بين المقاومة بمساعدة النوابض وتسلسلات متحكم بها على الجهاز. تتناول الممارسة الساقين والذراعين والجذع مع خيارات لتعديل الحركات. يُستبدل هذا النص التجريبي بالوصف المعتمد من الاستوديو.",
      },
      benefits: [
        dummyBenefit("Controlled Strength", "قوة متحكم بها", "Build strength with measured resistance and deliberate repetitions.", "ابنِ القوة بمقاومة مدروسة وتكرارات متأنية."),
        dummyBenefit("Core Awareness", "وعي عضلات الجذع", "Practice engaging the center of the body throughout each sequence.", "تدرّب على تنشيط مركز الجسم خلال كل تسلسل."),
        dummyBenefit("Movement Precision", "دقة الحركة", "Coordinate breath and alignment as the carriage moves.", "نسّق التنفس ومحاذاة الجسم مع حركة العربة."),
        dummyBenefit("Postural Support", "دعم وضعية الجسم", "Explore balanced positions that support tall, steady posture.", "استكشف وضعيات متوازنة تدعم قوامًا منتصبًا وثابتًا."),
        dummyBenefit("Joint Control", "التحكم بالمفاصل", "Move through a comfortable range with adjustable spring support.", "تحرك ضمن نطاق مريح مع دعم قابل لتعديل النوابض."),
        dummyBenefit("Full-Body Practice", "ممارسة شاملة للجسم", "Bring the upper and lower body into one connected practice.", "اجمع بين الجزء العلوي والسفلي من الجسم في ممارسة مترابطة."),
      ],
      audiences: [
        { en: "First-time reformer students", ar: "المبتدئون على جهاز الريفورمر" },
        { en: "Those building steady core control", ar: "من يعملون على ثبات عضلات الجذع" },
        { en: "Members seeking guided resistance work", ar: "الأعضاء الباحثون عن تمارين مقاومة موجهة" },
        { en: "Anyone wanting a considered full-body session", ar: "كل من يرغب في حصة شاملة ومدروسة" },
      ],
    }),
    title: { en: "Reformer Pilates", ar: "بيلاتس ريفورمر" },
    description: {
      en: "Build strength and control through precise, spring-assisted movement on the reformer.",
      ar: "ابنِ القوة والتحكم من خلال حركات دقيقة بمساعدة النوابض على جهاز الريفورمر.",
    },
    image: "/images/classes/reformer-pilates.webp",
  },
  breathwork: {
    id: "breathwork",
    ...dummyClassData({
      duration: { en: "40 Minutes", ar: "٤٠ دقيقة" },
      level: { en: "Open Level", ar: "مستوى مفتوح" },
      intensity: { en: "Gentle", ar: "لطيفة" },
      equipment: { en: "Mat & Cushion", ar: "حصيرة ووسادة" },
      classSize: { en: "Up to 12 Participants", ar: "حتى ١٢ مشاركًا" },
      sessions: [
        { day: { en: "Tuesday", ar: "الثلاثاء" }, time: "11:00 AM", level: { en: "Open Level", ar: "مستوى مفتوح" } },
        { day: { en: "Thursday", ar: "الخميس" }, time: "6:00 PM", level: { en: "Open Level", ar: "مستوى مفتوح" } },
      ],
      about: {
        en: "This sample Breathwork session offers a quiet setting to explore guided breathing patterns, gentle pauses, and moments of stillness. Participants are invited to settle into a comfortable position and follow cues at their own pace. Replace this draft with the studio's confirmed session details.",
        ar: "توفر حصة التنفس التجريبية أجواء هادئة لاستكشاف أنماط تنفس موجهة وفترات استراحة لطيفة ولحظات من السكون. يُدعى المشاركون إلى اتخاذ وضعية مريحة واتباع الإرشادات بالوتيرة المناسبة لهم. يُستبدل هذا النص بمعلومات الحصة المعتمدة من الاستوديو.",
      },
      benefits: [
        dummyBenefit("Breath Awareness", "الوعي بالتنفس", "Notice the natural pace and depth of each breath.", "لاحظ الإيقاع والعمق الطبيعيين لكل نفس."),
        dummyBenefit("A Moment to Pause", "لحظة للتوقف", "Set aside dedicated time for quiet, guided practice.", "خصص وقتًا للممارسة الهادئة والموجهة."),
        dummyBenefit("Gentle Focus", "تركيز هادئ", "Follow simple cues and return your attention to the present.", "اتبع إرشادات بسيطة وأعد انتباهك إلى اللحظة الحالية."),
        dummyBenefit("Ease & Stillness", "الراحة والسكون", "Explore comfortable positions and unhurried transitions.", "استكشف وضعيات مريحة وانتقالات غير متعجلة."),
        dummyBenefit("Mindful Rhythm", "إيقاع واعٍ", "Connect breathing patterns with a steady personal rhythm.", "اربط أنماط التنفس بإيقاعك الشخصي الثابت."),
        dummyBenefit("Relaxed Practice", "ممارسة مريحة", "Take part without special movement experience or equipment.", "شارك دون الحاجة إلى خبرة حركية أو معدات خاصة."),
      ],
      audiences: [
        { en: "People curious about guided breathing", ar: "من يرغبون في تجربة التنفس الموجه" },
        { en: "Members looking for a slower practice", ar: "الأعضاء الباحثون عن ممارسة أبطأ" },
        { en: "Anyone making room for mindful pauses", ar: "كل من يرغب في تخصيص وقت للتوقف الواعي" },
        { en: "Beginners seeking a gentle introduction", ar: "المبتدئون الباحثون عن بداية لطيفة" },
      ],
    }),
    title: { en: "Breathwork", ar: "تمارين التنفس" },
    description: {
      en: "Make space to slow down, reconnect with your breath, and settle into a more mindful rhythm.",
      ar: "امنح نفسك مساحة للهدوء والتواصل مع أنفاسك واستعادة إيقاع أكثر وعيًا.",
    },
    image: "/images/classes/breathwork.webp",
  },
  "mat-pilates": {
    id: "mat-pilates",
    ...dummyClassData({
      duration: { en: "45 Minutes", ar: "٤٥ دقيقة" },
      level: { en: "Beginner Friendly", ar: "مناسبة للمبتدئين" },
      intensity: { en: "Moderate", ar: "متوسطة" },
      equipment: { en: "Mat & Small Props", ar: "حصيرة وأدوات صغيرة" },
      classSize: { en: "Up to 14 Participants", ar: "حتى ١٤ مشاركًا" },
      sessions: [
        { day: { en: "Monday", ar: "الاثنين" }, time: "8:30 AM", level: { en: "Beginner", ar: "مبتدئ" } },
        { day: { en: "Saturday", ar: "السبت" }, time: "10:00 AM", level: { en: "All Levels", ar: "جميع المستويات" } },
      ],
      about: {
        en: "This sample Mat Pilates class uses a mat-based sequence to practice stability, coordination, and controlled movement. Exercises are introduced at a measured pace with room to adapt range and position. These are placeholder details for layout review and should be replaced with the studio's approved description.",
        ar: "تستخدم حصة البيلاتس التجريبية على الحصيرة تسلسلًا من التمارين لممارسة الثبات والتناسق والحركة المتحكم بها. تُقدم التمارين بوتيرة مدروسة مع إمكانية تعديل نطاق الحركة والوضعية. هذه تفاصيل مؤقتة لمراجعة التصميم ويجب استبدالها بالوصف المعتمد من الاستوديو.",
      },
      benefits: [
        dummyBenefit("Core Stability", "ثبات الجذع", "Practice steady engagement through a sequence of mat exercises.", "تدرّب على الثبات عبر سلسلة من تمارين الحصيرة."),
        dummyBenefit("Body Awareness", "الوعي بالجسم", "Pay attention to alignment and controlled transitions.", "انتبه إلى المحاذاة والانتقالات المتحكم بها."),
        dummyBenefit("Balanced Strength", "قوة متوازنة", "Work through movements for different areas of the body.", "مارس حركات تستهدف مناطق مختلفة من الجسم."),
        dummyBenefit("Coordination", "التناسق", "Link breathing and movement through simple sequences.", "اربط التنفس بالحركة من خلال تسلسلات بسيطة."),
        dummyBenefit("Flexible Options", "خيارات مرنة", "Adjust positions and range to suit your practice.", "عدّل الوضعيات ونطاق الحركة بما يناسب ممارستك."),
        dummyBenefit("Steady Progress", "تقدم تدريجي", "Build familiarity with foundational Pilates patterns.", "تعرّف تدريجيًا على أنماط البيلاتس الأساسية."),
      ],
      audiences: [
        { en: "People new to mat-based Pilates", ar: "من يبدؤون البيلاتس على الحصيرة" },
        { en: "Members practicing foundational movement", ar: "الأعضاء الذين يمارسون الحركات الأساسية" },
        { en: "Anyone focusing on core control", ar: "كل من يركز على التحكم بالجذع" },
        { en: "Those seeking a steady group practice", ar: "من يبحثون عن ممارسة جماعية ثابتة" },
      ],
    }),
    title: { en: "Mat Pilates", ar: "بيلاتس على الحصيرة" },
    description: {
      en: "A focused mat practice centered on deliberate movement, core awareness, and steady strength.",
      ar: "ممارسة مركزة على الحصيرة تتمحور حول الحركة الواعية وإدراك عضلات الجذع وبناء القوة بثبات.",
    },
    image: "/images/classes/mat-pilates.webp",
  },
  "yoga-flow": {
    id: "yoga-flow",
    ...dummyClassData({
      duration: { en: "55 Minutes", ar: "٥٥ دقيقة" },
      level: { en: "All Levels", ar: "جميع المستويات" },
      intensity: { en: "Gentle to Moderate", ar: "من لطيفة إلى متوسطة" },
      equipment: { en: "Mat & Blocks", ar: "حصيرة ومكعبات" },
      classSize: { en: "Up to 16 Participants", ar: "حتى ١٦ مشاركًا" },
      sessions: [
        { day: { en: "Tuesday", ar: "الثلاثاء" }, time: "9:00 AM", level: { en: "All Levels", ar: "جميع المستويات" } },
        { day: { en: "Friday", ar: "الجمعة" }, time: "5:30 PM", level: { en: "All Levels", ar: "جميع المستويات" } },
      ],
      about: {
        en: "This sample Yoga Flow class follows a connected series of standing and floor-based shapes, with time to notice breath and balance between transitions. The sequence is intended as a flexible placeholder until the studio confirms its teaching approach, class pace, and final description.",
        ar: "تتبع حصة تدفق اليوغا التجريبية سلسلة مترابطة من الوضعيات وقوفًا وعلى الأرض، مع وقت لملاحظة التنفس والتوازن بين الانتقالات. هذا التسلسل مؤقت إلى أن يعتمد الاستوديو أسلوب التدريس ووتيرة الحصة والوصف النهائي.",
      },
      benefits: [
        dummyBenefit("Moving Balance", "التوازن أثناء الحركة", "Explore balance while transitioning between selected poses.", "استكشف التوازن أثناء الانتقال بين وضعيات مختارة."),
        dummyBenefit("Breath & Movement", "التنفس والحركة", "Coordinate breath with a sequence of flowing movements.", "نسّق التنفس مع سلسلة من الحركات المتدفقة."),
        dummyBenefit("Everyday Mobility", "مرونة الحركة اليومية", "Move through varied shapes with comfortable options.", "تحرك عبر وضعيات متنوعة مع خيارات مريحة."),
        dummyBenefit("Focused Attention", "الانتباه والتركيز", "Return your focus to posture, breath, and steady movement.", "أعد تركيزك إلى الوضعية والتنفس والحركة الثابتة."),
        dummyBenefit("Gentle Strength", "قوة لطيفة", "Support the body through standing and floor-based poses.", "ادعم الجسم عبر وضعيات الوقوف والحركة على الأرض."),
        dummyBenefit("Flexible Pacing", "وتيرة مرنة", "Choose a pace and range that feels appropriate for you.", "اختر الوتيرة ونطاق الحركة المناسبين لك."),
      ],
      audiences: [
        { en: "People exploring a guided yoga sequence", ar: "من يستكشفون تسلسل يوغا موجهًا" },
        { en: "Members seeking mindful movement", ar: "الأعضاء الباحثون عن حركة واعية" },
        { en: "Anyone practicing balance and mobility", ar: "كل من يمارس التوازن والمرونة" },
        { en: "Students who prefer adaptable pacing", ar: "الممارسون الذين يفضلون وتيرة قابلة للتعديل" },
      ],
    }),
    title: { en: "Yoga Flow", ar: "تدفق اليوغا" },
    description: {
      en: "Move through a considered sequence that brings breath, balance, and mobility together.",
      ar: "تحرك عبر تسلسل مدروس يجمع بين التنفس والتوازن والمرونة.",
    },
    image: "/images/classes/yoga-flow.webp",
  },
  "private-sessions": {
    id: "private-sessions",
    ...dummyClassData({
      duration: { en: "60 Minutes", ar: "٦٠ دقيقة" },
      level: { en: "By Appointment", ar: "بموعد مسبق" },
      intensity: { en: "Tailored", ar: "حسب الاحتياج" },
      equipment: { en: "Selected by Instructor", ar: "يحددها المدرب" },
      classSize: { en: "One-to-One", ar: "فردية" },
      sessions: [
        { day: { en: "By Appointment", ar: "بموعد مسبق" }, time: "11:00 AM", level: { en: "Introductory", ar: "تمهيدي" } },
        { day: { en: "By Appointment", ar: "بموعد مسبق" }, time: "4:00 PM", level: { en: "Ongoing", ar: "مستمر" } },
      ],
      about: {
        en: "This sample private session is presented as an individual appointment with a practice shaped around a member's interests. The instructor and participant can use the time to discuss goals, movement preferences, and an appropriate session plan. Replace this example with the studio's confirmed private-session process.",
        ar: "تُعرض الجلسة الخاصة التجريبية كموعد فردي تُبنى ممارسته حول اهتمامات العضو. يمكن للمدرب والمشارك استخدام الوقت لمناقشة الأهداف وتفضيلات الحركة وخطة الحصة المناسبة. يُستبدل هذا المثال بآلية الجلسات الخاصة المعتمدة من الاستوديو.",
      },
      benefits: [
        dummyBenefit("Individual Attention", "اهتمام فردي", "Use dedicated time to focus on your movement questions.", "استفد من وقت مخصص للتركيز على استفساراتك الحركية."),
        dummyBenefit("Personal Practice", "ممارسة شخصية", "Shape the session around your stated interests and aims.", "شكّل الحصة حول اهتماماتك وأهدافك المعلنة."),
        dummyBenefit("Flexible Equipment", "معدات مرنة", "Select equipment in conversation with the instructor.", "اختر المعدات بالتشاور مع المدرب."),
        dummyBenefit("Focused Feedback", "ملاحظات مركزة", "Receive cues and adjustments during the practice.", "احصل على إرشادات وتعديلات أثناء الممارسة."),
        dummyBenefit("Adaptable Pace", "وتيرة قابلة للتعديل", "Set a comfortable pace for learning and movement.", "اختر وتيرة مريحة للتعلم والحركة."),
        dummyBenefit("Dedicated Time", "وقت مخصص", "Keep the appointment centered on your selected priorities.", "اجعل الموعد متمحورًا حول أولوياتك المحددة."),
      ],
      audiences: [
        { en: "Members preferring one-to-one guidance", ar: "الأعضاء الذين يفضلون التوجيه الفردي" },
        { en: "People with specific practice goals", ar: "من لديهم أهداف محددة لممارستهم" },
        { en: "Anyone asking for a tailored session", ar: "كل من يرغب في حصة مصممة خصيصًا" },
        { en: "Students seeking focused feedback", ar: "الممارسون الباحثون عن ملاحظات مركزة" },
      ],
    }),
    title: { en: "Private Sessions", ar: "جلسات خاصة" },
    description: {
      en: "A dedicated one-to-one practice shaped around your goals and movement journey.",
      ar: "ممارسة فردية مخصصة تُصاغ بما يناسب أهدافك ورحلتك في الحركة.",
    },
    image: "/images/classes/private-sessions.webp",
  },
  "mobility-recovery": {
    id: "mobility-recovery",
    isSampleContent: false,
    title: { en: "Mobility & Recovery", ar: "المرونة والتعافي" },
    description: {
      en: "A slower, restorative session that releases tight muscles, restores range of motion and helps your body recover well between harder training days.",
      ar: "حصة هادئة وتجديدية تساعد على إرخاء العضلات المشدودة واستعادة نطاق الحركة وتعافي الجسم بين أيام التدريب المكثف.",
    },
    image: "/images/classes/mobility-recovery-hero.webp",
    duration: { en: "45 Minutes", ar: "٤٥ دقيقة" },
    level: { en: "All Levels", ar: "جميع المستويات" },
    intensity: { en: "Low", ar: "منخفضة" },
    equipment: { en: "Mat, Foam Roller & Blocks", ar: "حصيرة وأسطوانة إسفنجية ومكعبات" },
    classSize: { en: "Up to 14 Participants", ar: "حتى ١٤ مشاركًا" },
    schedule: [
      { day: { en: "Monday", ar: "الاثنين" }, time: "10:30 AM", level: { en: "Intermediate", ar: "متوسط" } },
      { day: { en: "Wednesday", ar: "الأربعاء" }, time: "9:30 AM", level: { en: "Beginner", ar: "مبتدئ" } },
    ],
    about: {
      en: "Mobility & Recovery is built around controlled joint work, guided stretching and gentle release techniques. Rather than chasing intensity, each session works methodically through the hips, spine and shoulders to restore the range of motion that daily sitting and repetitive training slowly take away. It pairs well with stronger classes in your week and is equally valuable on its own. Expect to leave feeling looser, taller and noticeably more comfortable in the movements you repeat every day.",
      ar: "تعتمد حصة المرونة والتعافي على حركة المفاصل المتحكم بها والتمدد الموجه وتقنيات الإرخاء اللطيفة. وبدلًا من التركيز على الشدة، تعمل كل حصة بتأنٍ على الوركين والعمود الفقري والكتفين لاستعادة نطاق الحركة الذي يتأثر بالجلوس اليومي والتدريب المتكرر. تكمل هذه الحصة حصص القوة خلال الأسبوع، كما يمكن ممارستها بمفردها. ستغادر وأنت أكثر ارتياحًا ومرونة في الحركات التي تكررها كل يوم.",
    },
    benefits: [
      { title: { en: "Flexibility", ar: "المرونة" }, description: { en: "Increase mobility and improve joint range of motion without placing excessive stress on the body.", ar: "عزّز الحركة وحسّن نطاق المفاصل دون تحميل الجسم إجهادًا زائدًا." } },
      { title: { en: "Better Posture", ar: "وضعية أفضل" }, description: { en: "Build awareness of healthy alignment to reduce tension and move more efficiently throughout the day.", ar: "عزّز الوعي بمحاذاة الجسم الصحية لتخفيف التوتر والتحرك بكفاءة أكبر خلال اليوم." } },
      { title: { en: "Balance & Control", ar: "التوازن والتحكم" }, description: { en: "Improve coordination and stability while learning to move with greater precision and confidence.", ar: "حسّن التناسق والثبات وتعلم الحركة بدقة وثقة أكبر." } },
      { title: { en: "Mind-Body Connection", ar: "التواصل بين العقل والجسم" }, description: { en: "Develop greater awareness of your movement, breathing, and overall body mechanics.", ar: "طوّر وعيك بالحركة والتنفس وآلية عمل الجسم." } },
      { title: { en: "Core Strength", ar: "قوة الجذع" }, description: { en: "Develop deep core stability that supports better balance, posture, and everyday movement.", ar: "طوّر ثبات عضلات الجذع لدعم التوازن والوضعية والحركة اليومية." } },
      { title: { en: "Full-Body Strength", ar: "قوة الجسم بالكامل" }, description: { en: "Strengthen your entire body through controlled resistance and precise movement patterns.", ar: "قوِّ جسمك بالكامل عبر مقاومة متحكم بها وأنماط حركة دقيقة." } },
    ],
    audiences: [
      { label: { en: "Beginners exploring Pilates for the first time", ar: "مبتدئون يستكشفون البيلاتس للمرة الأولى" }, image: "/images/classes/detail/audience-beginners.webp" },
      { label: { en: "Anyone looking to improve posture and core strength", ar: "كل من يرغب في تحسين وضعية الجسم وقوة الجذع" }, image: "/images/classes/detail/audience-posture-core.webp" },
      { label: { en: "People recovering general mobility after inactivity", ar: "من يستعيدون مرونتهم بعد فترة من قلة النشاط" }, image: "/images/classes/detail/audience-mobility.webp" },
      { label: { en: "Members seeking low-impact, full-body training", ar: "الأعضاء الباحثون عن تدريب شامل منخفض التأثير" }, image: "/images/classes/detail/audience-low-impact.webp" },
    ],
    schedulePending: false,
  },
};

export function getClassDetails(id: string): ClassDetails | undefined {
  return classIds.includes(id as ClassId) ? classes[id as ClassId] : undefined;
}

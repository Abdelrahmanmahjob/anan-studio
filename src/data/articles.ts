import type { Locale } from "@/data/classes";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  publishedAt: string;
  image: string;
  imageAlt: Record<Locale, string>;
  sections: Record<Locale, ArticleSection[]>;
}

export const articles: Article[] = [
  {
    slug: "consistency-over-intensity",
    category: { en: "Article", ar: "مقال" },
    title: {
      en: "Why Consistency Matters More Than Intensity",
      ar: "لماذا يفوق الاستمرار شدة التمرين أهمية؟",
    },
    excerpt: {
      en: "Small, steady practices can create a stronger relationship with movement over time.",
      ar: "تساعد الممارسة المنتظمة والهادئة على بناء علاقة أقوى مع الحركة بمرور الوقت.",
    },
    publishedAt: "2026-08-17",
    image: "/images/articles/article-1.webp",
    imageAlt: {
      en: "A close view of a controlled Pilates movement",
      ar: "لقطة قريبة لحركة بيلاتس متزنة",
    },
    sections: {
      en: [
        {
          heading: "A practice you can return to",
          paragraphs: [
            "It is easy to think progress comes from doing more, faster. In mindful movement, a steady routine often matters more than a single demanding session.",
            "Regular practice gives you time to notice how your body responds, learn each movement, and build confidence without rushing the process.",
          ],
        },
        {
          heading: "Start with a rhythm that fits",
          paragraphs: [
            "Choose a schedule you can maintain and let it grow gradually. A focused class each week can be a meaningful beginning when it feels realistic for your life.",
            "Consistency is not about perfection. It is about returning with curiosity and giving your body room to progress at its own pace.",
          ],
        },
      ],
      ar: [
        {
          heading: "ممارسة يمكنك العودة إليها",
          paragraphs: [
            "قد يبدو التقدم مرتبطًا بزيادة الجهد والسرعة، لكن الانتظام غالبًا أهم من حصة واحدة مرهقة في الحركة الواعية.",
            "تمنحك الممارسة المتكررة وقتًا لملاحظة استجابة جسمك وتعلّم الحركات وبناء الثقة دون استعجال.",
          ],
        },
        {
          heading: "ابدأ بإيقاع يناسبك",
          paragraphs: [
            "اختر جدولًا تستطيع الالتزام به، ثم طوّره تدريجيًا. قد تكون حصة مركزة أسبوعيًا بداية جيدة عندما تناسب ظروف حياتك.",
            "الاستمرار لا يعني المثالية، بل العودة إلى الممارسة بفضول ومنح جسمك المساحة ليتقدم بإيقاعه الخاص.",
          ],
        },
      ],
    },
  },
  {
    slug: "your-first-pilates-class",
    category: { en: "Beginner Guide", ar: "دليل للمبتدئين" },
    title: {
      en: "What to Expect at Your First Pilates Class",
      ar: "ماذا تتوقع في حصة البيلاتس الأولى؟",
    },
    excerpt: {
      en: "A simple guide to arriving, getting comfortable, and finding your pace in class.",
      ar: "دليل بسيط للاستعداد للحصة والشعور بالراحة والعثور على الإيقاع المناسب.",
    },
    publishedAt: "2026-08-17",
    image: "/images/articles/article-2.webp",
    imageAlt: {
      en: "A bright and welcoming Pilates studio",
      ar: "استوديو بيلاتس مضيء ومرحب",
    },
    sections: {
      en: [
        {
          heading: "Arrive as you are",
          paragraphs: [
            "You do not need previous Pilates experience to begin. Let your instructor know that this is your first class so they can explain the equipment and offer options.",
            "Comfortable clothing that allows you to move freely is a good place to start. Give yourself a little time to settle into the studio before class begins.",
          ],
        },
        {
          heading: "Move at your own pace",
          paragraphs: [
            "A class may include breathing, alignment, and controlled sequences. Focus on the guidance rather than trying to match anyone else in the room.",
            "Ask questions whenever something feels unclear. A thoughtful first session is about learning and feeling comfortable, not getting every movement perfect.",
          ],
        },
      ],
      ar: [
        {
          heading: "تعال كما أنت",
          paragraphs: [
            "لا تحتاج إلى خبرة سابقة في البيلاتس لتبدأ. أخبر المدرب أنها حصتك الأولى ليشرح لك المعدات ويقترح بدائل مناسبة.",
            "ابدأ بملابس مريحة تتيح لك الحركة بحرية، واحرص على الوصول مبكرًا قليلًا لتستقر في الاستوديو قبل بدء الحصة.",
          ],
        },
        {
          heading: "تحرك بإيقاعك الخاص",
          paragraphs: [
            "قد تتضمن الحصة تمارين تنفس ومحاذاة وحركات متزنة. ركز على إرشادات المدرب بدلًا من محاولة مجاراة الآخرين.",
            "اسأل عندما تحتاج إلى توضيح. هدف الحصة الأولى هو التعلم والشعور بالراحة، وليس أداء كل حركة بإتقان.",
          ],
        },
      ],
    },
  },
  {
    slug: "morning-stretching",
    category: { en: "Wellness", ar: "العافية" },
    title: {
      en: "Morning Stretching for a Better Day",
      ar: "تمدد صباحي ليوم أفضل",
    },
    excerpt: {
      en: "A gentle way to create space, warm up, and bring awareness to the start of your day.",
      ar: "طريقة لطيفة لتهيئة الجسم واستعادة المساحة والحضور في بداية يومك.",
    },
    publishedAt: "2026-08-17",
    image: "/images/articles/article-3.webp",
    imageAlt: {
      en: "A restorative stretch on a studio mat",
      ar: "تمدد مريح على بساط في الاستوديو",
    },
    sections: {
      en: [
        {
          heading: "Ease into movement",
          paragraphs: [
            "A few unhurried movements can help you notice stiffness and start warming up without turning the morning into another demanding task.",
            "Try a comfortable reach, a gentle spinal movement, or a few slow breaths before deciding what your body needs today.",
          ],
        },
        {
          heading: "Keep it gentle",
          paragraphs: [
            "Stretch only within a comfortable range. You should feel a mild release, never sharp pain or pressure to force a deeper position.",
            "A short routine that feels good is easier to return to. Let your morning practice be an invitation to move with care.",
          ],
        },
      ],
      ar: [
        {
          heading: "ابدأ الحركة بهدوء",
          paragraphs: [
            "قد تساعدك بعض الحركات الهادئة على ملاحظة التيبس وتهيئة جسمك دون تحويل الصباح إلى مهمة مرهقة أخرى.",
            "جرّب تمددًا مريحًا أو حركة لطيفة للعمود الفقري أو عدة أنفاس بطيئة قبل تحديد ما يحتاجه جسمك اليوم.",
          ],
        },
        {
          heading: "حافظ على اللطف",
          paragraphs: [
            "تمدد ضمن نطاق مريح فقط. ينبغي أن تشعر براحة بسيطة، لا بألم حاد أو ضغط يجبرك على الوصول إلى وضعية أعمق.",
            "يسهل العودة إلى روتين قصير ومريح. اجعل ممارسة الصباح دعوة للحركة بعناية.",
          ],
        },
      ],
    },
  },
  {
    slug: "breath-and-movement",
    category: { en: "Article", ar: "مقال" },
    title: {
      en: "How Breath Improves Every Movement",
      ar: "كيف يعزز التنفس كل حركة",
    },
    excerpt: {
      en: "Breath can help you find a calmer rhythm and more awareness through each sequence.",
      ar: "يساعدك التنفس على إيجاد إيقاع أهدأ ووعي أكبر خلال كل حركة.",
    },
    publishedAt: "2026-08-17",
    image: "/images/articles/article-4.webp",
    imageAlt: {
      en: "A quiet studio space made for mindful practice",
      ar: "مساحة هادئة للممارسة الواعية في الاستوديو",
    },
    sections: {
      en: [
        {
          heading: "Let breath support the movement",
          paragraphs: [
            "Breathing is part of the practice, not a separate task. A steady breath can help you stay present as your body moves through a sequence.",
            "Rather than trying to control every inhale, notice the natural rhythm of your breathing and use your instructor’s cues as a guide.",
          ],
        },
        {
          heading: "Build awareness over time",
          paragraphs: [
            "As you become familiar with a movement, coordinating breath and motion may feel more natural. Give yourself time to explore that connection.",
            "If you feel tense or lose your rhythm, pause for a comfortable breath and begin again without judgment.",
          ],
        },
      ],
      ar: [
        {
          heading: "دع التنفس يدعم الحركة",
          paragraphs: [
            "التنفس جزء من الممارسة وليس مهمة منفصلة. يساعدك إيقاع التنفس الهادئ على الحضور بينما يتحرك جسمك خلال التسلسل.",
            "بدلًا من محاولة التحكم بكل شهيق، لاحظ إيقاع تنفسك الطبيعي واستعن بتوجيهات المدرب.",
          ],
        },
        {
          heading: "عزز وعيك مع الوقت",
          paragraphs: [
            "كلما اعتدت على الحركة، قد يصبح التنسيق بين التنفس والحركة أكثر سلاسة. امنح نفسك وقتًا لاستكشاف هذا الترابط.",
            "إذا شعرت بالتوتر أو فقدت إيقاعك، توقف وخذ نفسًا مريحًا ثم ابدأ مجددًا دون أحكام.",
          ],
        },
      ],
    },
  },
  {
    slug: "morning-wellness-routine",
    category: { en: "Guide", ar: "دليل" },
    title: {
      en: "Creating a Morning Wellness Routine",
      ar: "إنشاء روتين صباحي للعافية",
    },
    excerpt: {
      en: "Build a supportive start to the day with a few simple, repeatable moments.",
      ar: "ابدأ يومك بلحظات بسيطة ومتكررة تدعم إحساسك بالعافية.",
    },
    publishedAt: "2026-08-17",
    image: "/images/articles/article-5.avif",
    imageAlt: {
      en: "A calming ritual and mindful movement practice",
      ar: "طقس هادئ وممارسة للحركة الواعية",
    },
    sections: {
      en: [
        {
          heading: "Make room for what matters",
          paragraphs: [
            "A wellness routine does not need to be long or complicated. Think about what helps you feel grounded, then choose one or two moments you can repeat.",
            "That might be a glass of water, a few minutes of breathing, or gentle movement before the day gets busy.",
          ],
        },
        {
          heading: "Let your routine change with you",
          paragraphs: [
            "Some mornings will allow more time than others. Keep your plan flexible so that it can support your day instead of becoming another source of pressure.",
            "Notice what feels helpful and adjust as your needs shift. Small rituals can create a steadier transition into the day.",
          ],
        },
      ],
      ar: [
        {
          heading: "خصص وقتًا لما يهمك",
          paragraphs: [
            "لا يحتاج روتين العافية إلى أن يكون طويلًا أو معقدًا. فكر فيما يساعدك على الشعور بالاتزان، ثم اختر لحظة أو اثنتين تستطيع تكرارهما.",
            "قد تكون شرب الماء أو دقائق من التنفس أو حركة لطيفة قبل انشغال اليوم.",
          ],
        },
        {
          heading: "دع روتينك يتغير معك",
          paragraphs: [
            "تختلف مساحة الوقت من صباح إلى آخر. اجعل خطتك مرنة لتدعم يومك بدلًا من أن تصبح مصدر ضغط إضافيًا.",
            "لاحظ ما يفيدك وعدّل روتينك مع تغير احتياجاتك. قد تساعدك الطقوس الصغيرة على بدء يومك بهدوء أكبر.",
          ],
        },
      ],
    },
  },
  {
    slug: "pilates-vs-yoga",
    category: { en: "Article", ar: "مقال" },
    title: {
      en: "Pilates vs Yoga: Which Is Right for You?",
      ar: "البيلاتس أم اليوغا: أيهما يناسبك؟",
    },
    excerpt: {
      en: "Explore what the two practices share and how their different approaches may suit you.",
      ar: "اكتشف ما تشترك فيه الممارستان وكيف قد تناسبك أساليبهما المختلفة.",
    },
    publishedAt: "2026-08-17",
    image: "/images/articles/article-6.avif",
    imageAlt: {
      en: "A small group practicing mindful movement together",
      ar: "مجموعة صغيرة تمارس الحركة الواعية معًا",
    },
    sections: {
      en: [
        {
          heading: "Different paths, shared awareness",
          paragraphs: [
            "Pilates and yoga both invite attention to breath, posture, and the way you move. Each offers a thoughtful way to build a more connected movement practice.",
            "A Pilates class often emphasizes controlled movement, alignment, and strength. Yoga styles vary, and may include flowing sequences, longer-held postures, or restorative practice.",
          ],
        },
        {
          heading: "Choose what feels supportive",
          paragraphs: [
            "There is no single right choice for everyone. Your goals, comfort, and preferred pace can help you decide where to begin.",
            "You can also explore both over time. Notice how each practice feels and let your experience guide what you choose next.",
          ],
        },
      ],
      ar: [
        {
          heading: "طريقان ووعي مشترك",
          paragraphs: [
            "تدعوك البيلاتس واليوغا إلى الانتباه للتنفس والوضعية وطريقة الحركة. وتوفر كل منهما أسلوبًا مدروسًا لبناء ممارسة أكثر ترابطًا.",
            "تركز حصة البيلاتس غالبًا على الحركة المتزنة والمحاذاة والقوة. وتتعدد أساليب اليوغا بين التسلسلات المتدفقة والوضعيات الثابتة والممارسة الاسترخائية.",
          ],
        },
        {
          heading: "اختر ما يدعمك",
          paragraphs: [
            "لا يوجد خيار واحد يناسب الجميع. تساعدك أهدافك وراحتك والإيقاع الذي تفضله على اختيار نقطة البداية.",
            "يمكنك تجربة الممارستين مع الوقت، وملاحظة شعورك في كل منهما، ثم الاسترشاد بتجربتك فيما تختاره لاحقًا.",
          ],
        },
      ],
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

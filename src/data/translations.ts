export type Locale = "ar" | "en";

export const translations = {
  ar: {
    dir: "rtl" as const,
    meta: {
      title: "شركة رواد عالم السيارات | استيراد وسائل النقل وكمالياتها",
      description:
        "شركة رواد عالم السيارات لإستيراد وسائل النقل وكمالياتها بمختلف أنواعها — ريادة في استيراد السيارات، المعدات الثقيلة، والمركبات البحرية في ليبيا.",
    },
    nav: {
      home: "الرئيسية",
      sectors: "القطاعات",
      services: "خدماتنا",
      contact: "تواصل معنا",
      cta: "اطلب استشارة",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      badge: "الريادة في الاستيراد والحلول المتكاملة",
      title: "شركة رواد عالم السيارات",
      subtitle: "لإستيراد وسائل النقل وكمالياتها بمختلف أنواعها",
      description:
        "شريككم الموثوق في ليبيا لتوفير أحدث المركبات والمعدات الثقيلة والحلول البحرية من الأسواق العالمية، مع دعم فني وخدمة ما بعد البيع بمعايير احترافية.",
      ctaPrimary: "استكشف خدماتنا",
      ctaSecondary: "تواصل مباشرة",
      stats: [
        {
          value: "+100%",
          label: "مطابقة للمواصفات القياسية",
          detail: "Certified Quality Standards",
          ltr: true,
        },
        {
          value: "4 قطاعات",
          label: "سيارات • معدات ثقيلة • دراجات نارية وبحرية • قطع غيار",
          detail: "Cars • Heavy • Motorcycles & Marine • Parts",
          ltr: false,
        },
        {
          value: "توريد مباشر",
          label: "من كبرى الأسواق العالمية",
          detail: "Direct Global Sourcing",
          ltr: false,
        },
      ],
    },
    services: {
      eyebrow: "منظومة الخدمات",
      title: "خدماتنا",
      description:
        "منظومة متكاملة تغطي الاستيراد والتوريد والتأجير وقطع الغيار والكماليات عبر أربعة قطاعات أساسية.",
      request: "اطلب هذه الخدمة",
      items: [
        {
          id: "01",
          title: "استيراد وبيع السيارات",
          description:
            "توفير أحدث الموديلات والمركبات بمختلف فئاتها وفق أعلى المواصفات القياسية.",
        },
        {
          id: "02",
          title: "تأجير السيارات",
          description:
            "حلول تأجير مرنة للأفراد والشركات بأسطول حديث ومجهز بالكامل.",
        },
        {
          id: "03",
          title: "الآلات والمعدات الثقيلة",
          description:
            "استيراد وتوريد المعدات الإنشائية والصناعية الثقيلة للمشاريع الكبرى.",
        },
        {
          id: "04",
          title: "الدراجات النارية والدراجات النارية البحرية",
          description:
            "استيراد وتوفير مختلف أنواع الدراجات النارية (الموطوات) والدراجات النارية البحرية (الجات سكي) بأحدث الموديلات والمواصفات.",
        },
        {
          id: "05",
          title: "قطع الغيار الأصلية",
          description:
            "منظومة متكاملة لتوفير قطع الغيار المعتمدة للسيارات والآلات الثقيلة والبحرية.",
        },
        {
          id: "06",
          title: "الكماليات والإكسسوارات",
          description:
            "تشكيلة واسعة من كماليات السيارات ومعدات التجهيز عالية الجودة.",
        },
      ],
    },
    sectors: {
      eyebrow: "نطاق التغطية",
      title: "القطاعات",
      description:
        "أربعة قطاعات تشغيلية تغطي السيارات، المعدات الثقيلة، الدراجات النارية والدراجات النارية البحرية، وقطع الغيار والكماليات.",
      items: [
        {
          id: "cars",
          title: "السيارات",
          description:
            "استيراد وبيع وتأجير السيارات بمختلف فئاتها.",
        },
        {
          id: "heavy",
          title: "المعدات الثقيلة",
          description:
            "توريد الآلات والمعدات الثقيلة للمشاريع والإنشاءات.",
        },
        {
          id: "marine",
          title: "الدراجات النارية والدراجات النارية البحرية",
          description:
            "استيراد وتوفير مختلف أنواع الدراجات النارية (الموطوات) والدراجات النارية البحرية (الجات سكي) بأحدث الموديلات والمواصفات.",
        },
        {
          id: "parts",
          title: "قطع الغيار والكماليات",
          description:
            "توفير قطع الغيار الأصلية وكماليات النقل بمختلف أنواعها.",
        },
      ],
    },
    standards: {
      eyebrow: "التميز التشغيلي",
      title: "معايير الجودة والاعتمادية",
      description:
        "نبني علاقات طويلة الأمد على الشفافية، المطابقة القياسية، وسلسلة توريد موثوقة.",
      pillars: [
        {
          title: "الاستيراد المباشر من الأسواق العالمية",
          description: "شبكات توريد عالمية تضمن أصالة المنتج وسرعة التوريد.",
        },
        {
          title: "مطابقة المواصفات القياسية",
          description: "اختيار دقيق وفق معايير الجودة والمتطلبات التشغيلية.",
        },
        {
          title: "تغطية شاملة عبر أربعة قطاعات",
          description:
            "سيارات، معدات ثقيلة، دراجات نارية وبحرية، وقطع غيار وكماليات.",
        },
      ],
    },
    about: {
      eyebrow: "هويتنا المؤسسية",
      title: "عن الشركة",
      description:
        "شركة رواد عالم السيارات كيان تجاري متخصص في استيراد وسائل النقل وكمالياتها بمختلف أنواعها، يعمل وفق منهجية احترافية تجمع بين الخبرة السوقية والدقة التقنية.",
      points: [
        "تركيز على الاعتمادية والاستدامة في سلاسل التوريد",
        "حلول مخصصة للأفراد والمؤسسات والمشاريع الكبرى",
        "دعم متكامل يشمل الاستشارة والتوريد وخدمة ما بعد البيع",
      ],
      profileLabel: "الملف المؤسسي",
      sectorsLabel: "القطاعات",
      sectorsValue: "4 قطاعات",
    },
    contact: {
      eyebrow: "قنوات الاتصال",
      title: "تواصل معنا",
      description:
        "للاستفسارات والعروض التجارية والطلبات الخاصة، تواصل مباشرة عبر الهاتف أو واتساب، أو أرسل طلبك عبر النموذج.",
      channelsTitle: "قنوات التواصل المباشر",
      formTitle: "نموذج استفسار سريع",
      locationLabel: "الموقع",
      locationValue: "ليبيا",
      phoneLabel: "هاتف / واتساب",
      call: "اتصال",
      whatsapp: "واتساب",
      copy: "نسخ",
      copied: "تم النسخ",
      sendTo: "إرسال إلى",
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "أدخل اسمك الكامل",
      phone: "رقم الهاتف",
      phonePlaceholder: "مثال: 091XXXXXXX",
      service: "نوع الخدمة المطلوبة",
      servicePlaceholder: "اختر الخدمة",
      message: "تفاصيل الطلب",
      messagePlaceholder: "اكتب تفاصيل طلبك أو استفسارك...",
      submit: "إرسال عبر واتساب",
      validation: {
        name: "يرجى إدخال الاسم الكامل",
        phone: "يرجى إدخال رقم هاتف صحيح",
        service: "يرجى اختيار نوع الخدمة",
        message: "يرجى كتابة تفاصيل الطلب",
      },
      whatsappIntro: "طلب استشارة جديد من الموقع",
      whatsappName: "الاسم",
      whatsappPhone: "الهاتف",
      whatsappService: "الخدمة",
      whatsappMessage: "التفاصيل",
      formHint: "سيتم فتح واتساب برسالة منسّقة تتضمن بيانات طلبك.",
    },
    footer: {
      legalName:
        "شركة رواد عالم السيارات لإستيراد وسائل النقل وكمالياتها بمختلف أنواعها",
      quickLinks: "روابط سريعة",
      contactInfo: "بيانات التواصل",
      rights: "جميع الحقوق محفوظة",
    },
    theme: {
      light: "الوضع الفاتح",
      dark: "الوضع الداكن",
    },
    lang: {
      ar: "ع",
      en: "EN",
    },
  },
  en: {
    dir: "ltr" as const,
    meta: {
      title: "Rowad Alam Al-Sayarat | Transportation Import & Accessories",
      description:
        "Rowad Alam Al-Sayarat Co. for Importing Transportation Means & Accessories — leadership in automotive, heavy machinery, and marine solutions across Libya.",
    },
    nav: {
      home: "Home",
      sectors: "Sectors",
      services: "Services",
      contact: "Contact",
      cta: "Request Consultation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      badge: "Leadership in Import & Integrated Solutions",
      title: "Rowad Alam Al-Sayarat",
      subtitle: "Importing Transportation Means & Accessories of All Types",
      description:
        "Your trusted partner in Libya for sourcing modern vehicles, heavy equipment, and marine solutions from global markets — backed by professional after-sales support.",
      ctaPrimary: "Explore Our Services",
      ctaSecondary: "Contact Directly",
      stats: [
        {
          value: "+100%",
          label: "Certified Quality Standards",
          detail: "مطابقة للمواصفات القياسية",
          ltr: true,
        },
        {
          value: "4 Sectors",
          label: "Cars • Heavy • Motorcycles & Marine • Parts",
          detail: "سيارات • معدات ثقيلة • دراجات نارية وبحرية • قطع غيار",
          ltr: false,
        },
        {
          value: "Direct Supply",
          label: "From major global markets",
          detail: "Direct Global Sourcing",
          ltr: false,
        },
      ],
    },
    services: {
      eyebrow: "Service Portfolio",
      title: "Our Services",
      description:
        "An integrated portfolio covering import, supply, rental, genuine parts, and accessories across four core sectors.",
      request: "Request this service",
      items: [
        {
          id: "01",
          title: "Importing & Selling Cars",
          description:
            "Supplying the latest models and vehicle categories to the highest quality standards.",
        },
        {
          id: "02",
          title: "Car Rental",
          description:
            "Flexible rental solutions for individuals and enterprises with a modern, fully equipped fleet.",
        },
        {
          id: "03",
          title: "Heavy Machinery & Equipment",
          description:
            "Importing and supplying construction and industrial heavy equipment for major projects.",
        },
        {
          id: "04",
          title: "Motorcycles & Marine Watercraft",
          description:
            "Importing and supplying a wide range of street/sport motorcycles and marine jet skis with the latest models and specifications.",
        },
        {
          id: "05",
          title: "Genuine Spare Parts",
          description:
            "An integrated system for certified spare parts for cars, heavy machinery, and marine units.",
        },
        {
          id: "06",
          title: "Accessories & Upgrades",
          description:
            "A wide selection of automotive accessories and high-quality equipment upgrades.",
        },
      ],
    },
    sectors: {
      eyebrow: "Coverage Scope",
      title: "Sectors",
      description:
        "Four operational sectors covering cars, heavy machinery, motorcycles & marine watercraft, and spare parts & accessories.",
      items: [
        {
          id: "cars",
          title: "Cars",
          description:
            "Importing, selling, and renting cars across all categories.",
        },
        {
          id: "heavy",
          title: "Heavy Machinery",
          description:
            "Supplying heavy machinery and equipment for projects and construction.",
        },
        {
          id: "marine",
          title: "Motorcycles & Marine Watercraft",
          description:
            "Importing and supplying a wide range of street/sport motorcycles and marine jet skis with the latest models and specifications.",
        },
        {
          id: "parts",
          title: "Spare Parts & Accessories",
          description:
            "Supplying genuine spare parts and transportation accessories of all types.",
        },
      ],
    },
    standards: {
      eyebrow: "Operational Excellence",
      title: "Quality Standards & Reliability",
      description:
        "We build long-term partnerships on transparency, certified compliance, and a dependable supply chain.",
      pillars: [
        {
          title: "Direct Global Sourcing",
          description:
            "International supply networks that secure authenticity and reliable delivery timelines.",
        },
        {
          title: "Certified Quality Standards",
          description:
            "Precise selection aligned with quality benchmarks and operational requirements.",
        },
        {
          title: "Full Coverage Across Four Sectors",
          description:
            "Cars, heavy machinery, motorcycles & marine watercraft, and spare parts & accessories.",
        },
      ],
    },
    about: {
      eyebrow: "Corporate Identity",
      title: "About the Company",
      description:
        "Rowad Alam Al-Sayarat is a specialized commercial entity focused on importing transportation means and accessories of all types, combining market expertise with technical precision.",
      points: [
        "Reliability and continuity at the core of our supply chains",
        "Tailored solutions for individuals, organizations, and major projects",
        "End-to-end support from consultation to after-sales service",
      ],
      profileLabel: "Corporate Profile",
      sectorsLabel: "Sectors",
      sectorsValue: "4 Sectors",
    },
    contact: {
      eyebrow: "Communication Channels",
      title: "Contact Us",
      description:
        "For commercial inquiries, quotations, and specialized requests, reach us by phone or WhatsApp, or submit your request through the form.",
      channelsTitle: "Direct Channels",
      formTitle: "Quick Inquiry Form",
      locationLabel: "Location",
      locationValue: "Libya",
      phoneLabel: "Phone / WhatsApp",
      call: "Call",
      whatsapp: "WhatsApp",
      copy: "Copy",
      copied: "Copied",
      sendTo: "Send to",
      fullName: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      phone: "Phone Number",
      phonePlaceholder: "e.g. 091XXXXXXX",
      service: "Required Service",
      servicePlaceholder: "Select a service",
      message: "Request Details",
      messagePlaceholder: "Describe your request or inquiry...",
      submit: "Send via WhatsApp",
      validation: {
        name: "Please enter your full name",
        phone: "Please enter a valid phone number",
        service: "Please select a service type",
        message: "Please provide request details",
      },
      whatsappIntro: "New consultation request from the website",
      whatsappName: "Name",
      whatsappPhone: "Phone",
      whatsappService: "Service",
      whatsappMessage: "Details",
      formHint:
        "WhatsApp will open with a formatted message containing your request.",
    },
    footer: {
      legalName:
        "Rowad Alam Al-Sayarat Co. for Importing Transportation Means & Accessories of All Types",
      quickLinks: "Quick Links",
      contactInfo: "Contact Information",
      rights: "All rights reserved",
    },
    theme: {
      light: "Light mode",
      dark: "Dark mode",
    },
    lang: {
      ar: "AR",
      en: "EN",
    },
  },
} as const;

export type TranslationDictionary = (typeof translations)[Locale];

export const PHONES = [
  {
    id: "primary",
    display: "+218 91-5904640",
    tel: "+218915904640",
    wa: "218915904640",
  },
  {
    id: "secondary",
    display: "+218 91-0660012",
    tel: "+218910660012",
    wa: "218910660012",
  },
] as const;

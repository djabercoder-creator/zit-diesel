/* ============================================================================
   ZIT DIESEL® — FICHIER DE CONFIGURATION UNIQUE (العربية فقط)
   ----------------------------------------------------------------------------
   كل ما يمكن تعديله في الصفحة موجود في هذا الملف:
   الشعار، أرقام الهاتف، الفروع، روابط الخرائط، روابط التواصل، والنصوص.

   • لتغيير رقم هاتف        → branches[].phone + branches[].phoneDisplay
   • لتغيير موقع فرع        → branches[].mapsQuery / mapsUrl / directionsUrl
   • لإضافة فرع             → نسخ كتلة { ... } كاملة داخل "branches"
   • لتغيير الشعار          → استبدال assets/img/logo.png بنفس الاسم
   • لتغيير غلاف الصفحة     → استبدال assets/img/cover.jpg (أو تعديل cover.src)
   • لتفعيل لينكدإن          → وضع "enabled: true" مع رابط "url"

   لا حاجة لتعديل HTML أو CSS.
   ========================================================================== */

window.ZIT_DIESEL = {
  /* عنوان الصفحة الرسمي (يُستعمل في SEO وفي رابط الموقع). */
  siteUrl: "https://zitdiesel.com/",

  /* ---------------------------------------------------------------- العلامة */
  brand: {
    name: "ZIT DIESEL",
    mark: "®",
    logo: "assets/img/logo.png",
    logoAlt: "شعار ZIT DIESEL",
    tagline: "شريككم في عالم السيارات",
    description: "متخصصون في إصلاح وضبط أنظمة حقن الديزل للسيارات والشاحنات، بتجهيزات حديثة وفريق تقني متمكن."
  },

  /* ------------------------------------------------------------ SEO / المشاركة */
  meta: {
    title: "ZIT DIESEL® — حقن الديزل · تمنراست والجزائر العاصمة",
    description: "إصلاح وضبط أنظمة حقن الديزل للسيارات والشاحنات. ثلاثة فروع في تمنراست والجزائر العاصمة. اتصلوا بنا أو راسلونا على واتساب."
  },

  /* ------------------------------------------------------------ غلاف الصفحة */
  cover: {
    src: "assets/img/cover.jpg",
    small: "assets/img/cover-900.jpg",
    alt: "غلاف ZIT DIESEL — خبرة في حقن الديزل، جودة وأداء، وقطع أصلية."
  },

  /* ------------------------------------------------------------ لون العلامة */
  theme: {
    accent: "#FDCC02" // أصفر ZIT DIESEL (مطابق لخلفية الشعار) — قابل للتعديل
  },

  /* ------------------------------------------------------------ روابط التواصل
     ترتيب العرض = ترتيب الجدول. "enabled: false" يخفي الرابط. */
  socials: [
    {
      id: "website",
      icon: "globe",
      label: "الموقع الرسمي",
      handle: "zitdiesel.com",
      url: "https://zitdiesel.com/",
      enabled: true
    },
    {
      id: "facebook",
      icon: "facebook",
      label: "فيسبوك",
      handle: "ZIT DIESEL",
      url: "https://www.facebook.com/profile.php?id=61557974900162",
      enabled: true
    },
    {
      id: "instagram",
      icon: "instagram",
      label: "إنستغرام",
      handle: "@zitdiesel",
      url: "https://www.instagram.com/zitdiesel",
      enabled: true
    },
    {
      id: "tiktok",
      icon: "tiktok",
      label: "تيك توك",
      handle: "@zit.diesel",
      url: "https://www.tiktok.com/@zit.diesel",
      enabled: true
    },
    {
      id: "linkedin",
      icon: "linkedin",
      label: "لينكدإن",
      handle: "ZIT DIESEL",
      url: "", // الرابط الرسمي غير مؤكد — يُضاف ثم يُفعَّل
      enabled: false
    }
  ],

  /* ------------------------------------------------------------ الفروع والهواتف
     "phone" : الرقم المحلي (يُستعمل لتوليد tel: وواتساب +213).
     "mapsQuery" : بحث خرائط Google (يمكن استبداله بالعنوان الدقيق أو الإحداثيات
     مثل "36.7076,3.1725" عند توفرها). */
  branches: [
    {
      id: "tahaggart",
      area: "تهقارت",
      city: "تمنراست",
      phone: "0662067447",
      phoneDisplay: "0662 06 74 47",
      whatsapp: true,
      whatsappMessage: "مرحباً ZIT DIESEL، أتواصل معكم عبر صفحتكم. أرغب في الاستفسار عن خدماتكم.",
      mapsQuery: "ZIT DIESEL Tamanrasset Tahaggart",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ZIT+DIESEL+Tamanrasset+Tahaggart",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=ZIT+DIESEL+Tamanrasset+Tahaggart"
    },
    {
      id: "tihagouine",
      area: "تيهقوين",
      city: "تمنراست",
      phone: "0670272020",
      phoneDisplay: "0670 27 20 20",
      whatsapp: true,
      whatsappMessage: "مرحباً ZIT DIESEL، أتواصل معكم عبر صفحتكم. أرغب في الاستفسار عن خدماتكم.",
      mapsQuery: "ZIT DIESEL Tamanrasset Tihagouine",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ZIT+DIESEL+Tamanrasset+Tihagouine",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=ZIT+DIESEL+Tamanrasset+Tihagouine"
    },
    {
      id: "eucalyptus",
      area: "الكاليتوس",
      city: "الجزائر العاصمة",
      phone: "0550409040",
      phoneDisplay: "0550 40 90 40",
      whatsapp: true,
      whatsappMessage: "مرحباً ZIT DIESEL، أتواصل معكم عبر صفحتكم. أرغب في الاستفسار عن خدماتكم.",
      mapsQuery: "ZIT DIESEL Les Eucalyptus Alger",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ZIT+DIESEL+Les+Eucalyptus+Alger",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=ZIT+DIESEL+Les+Eucalyptus+Alger"
    }
  ],

  /* ------------------------------------------------------------ نصوص الواجهة */
  ui: {
    country: "الجزائر",

    hero: {
      ctaCall: "اتصل الآن",
      ctaSite: "زيارة الموقع",
      meta: "3 فروع · تمنراست والجزائر العاصمة"
    },

    phones: {
      title: "أرقام الهواتف",
      call: "اتصال",
      whatsapp: "واتساب"
    },

    links: {
      title: "روابط التواصل"
    },

    agencies: {
      title: "مواقعنا",
      sub: "خرائط تفاعلية: قرّبوا أو أبعدوا، واسحبوا الخريطة لاستكشاف الموقع.",
      directions: "الاتجاهات",
      maps: "عرض الخريطة",
      mapOf: "خريطة"
    },

    footer: {
      rights: "جميع الحقوق محفوظة."
    },

    a11y: {
      skip: "انتقل إلى المحتوى",
      home: "ZIT DIESEL — الصفحة الرئيسية",
      callBranch: "الاتصال بفرع {branch}",
      waBranch: "مراسلة فرع {branch} على واتساب",
      openMaps: "فتح موقع فرع {branch} على خرائط Google",
      directionsTo: "الاتجاهات إلى فرع {branch}",
      external: "يفتح في نافذة جديدة"
    }
  }
};

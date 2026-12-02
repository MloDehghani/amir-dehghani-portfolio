/**
 * منبع واحد اطلاعات رزومه.
 * برای به‌روزرسانی محتوا فقط همین فایل را ویرایش کنید.
 * فیلدهای خالی، مانند نام دانشگاه کارشناسی ارشد، در سایت نمایش داده نمی‌شوند.
 */

export type Locale = "fa" | "en";

export type Localized = Record<Locale, string>;

export const person = {
  name: {
    fa: "امیر حسین دهقانی",
    en: "Amir Hossein Dehghani",
  },
  title: {
    fa: "توسعه‌دهنده ارشد فول‌استک",
    en: "Senior Full Stack Developer",
  },
  location: {
    fa: "یزد، تفت، ایران",
    en: "Taft, Yazd, Iran",
  },
  phoneDisplay: {
    fa: "۰۹۱۶ ۲۵۹ ۳۳۴۵",
    en: "0916 259 3345",
  },
  phoneHref: "tel:+989162593345",
  email: "amir.dehghani.official@gmail.com",
  summary: {
    fa: "توسعه‌دهنده ارشد نرم‌افزار با بیش از ۵ سال تجربه در طراحی، توسعه و نگهداری اپلیکیشن‌های تحت وب و راهکارهای نرم‌افزاری.",
    en: "Senior software developer with more than five years of experience designing, developing, and maintaining web applications and software solutions.",
  },
  about: {
    fa: [
      "توسعه‌دهنده ارشد نرم‌افزار با بیش از ۵ سال تجربه در طراحی، توسعه و نگهداری اپلیکیشن‌های تحت وب و راهکارهای نرم‌افزاری. دارای تجربه در توسعه رابط کاربری و سمت سرور، طراحی و پیاده‌سازی API، کار با پایگاه‌های داده و به‌کارگیری معماری‌های نرم‌افزاری مقیاس‌پذیر.",
      "مسلط به اکوسیستم‌های متنوع توسعه وب و آشنا با اصول مهندسی نرم‌افزار، معماری تمیز، طراحی سیستم و بهینه‌سازی عملکرد. دارای تجربه فعالیت در تیم‌های توسعه نرم‌افزار، رشد از نقش توسعه‌دهنده Front-End تا Full Stack Developer و مشارکت در هدایت فنی و مدیریت تیم.",
    ],
    en: [
      "Senior software developer with more than five years of experience designing, developing, and maintaining web applications and software solutions. Experienced in user-interface and server-side development, API design and implementation, databases, and scalable software architectures.",
      "Comfortable across a range of web development ecosystems and familiar with software engineering principles, clean architecture, system design, and performance optimization. Experienced working in software teams, having grown from a Front-End Developer role to Full Stack Developer, and contributed to technical leadership and team management.",
    ],
  },
  focus: [
    {
      fa: "طراحی و توسعه رابط کاربری و سمت سرور",
      en: "User-interface and server-side design and development",
    },
    {
      fa: "طراحی، پیاده‌سازی و یکپارچه‌سازی API",
      en: "API design, implementation, and integration",
    },
    {
      fa: "کار با پایگاه‌های داده و معماری‌های مقیاس‌پذیر",
      en: "Databases and scalable software architectures",
    },
    {
      fa: "معماری تمیز، طراحی سیستم و بهینه‌سازی عملکرد",
      en: "Clean architecture, system design, and performance optimization",
    },
    {
      fa: "فعالیت تیمی، رشد فنی و مشارکت در هدایت تیم",
      en: "Team delivery, technical growth, and contribution to team leadership",
    },
  ],
} as const;

export const navigation = [
  {
    id: "about",
    index: { fa: "۰۱", en: "01" },
    title: { fa: "درباره من", en: "About" },
    nav: { fa: "درباره", en: "About" },
  },
  {
    id: "skills",
    index: { fa: "۰۲", en: "02" },
    title: { fa: "مهارت‌ها", en: "Skills" },
    nav: { fa: "مهارت‌ها", en: "Skills" },
  },
  {
    id: "experience",
    index: { fa: "۰۳", en: "03" },
    title: { fa: "سوابق شغلی", en: "Experience" },
    nav: { fa: "سوابق", en: "Experience" },
  },
  {
    id: "projects",
    index: { fa: "۰۴", en: "04" },
    title: { fa: "پروژه‌های منتخب", en: "Selected projects" },
    nav: { fa: "پروژه‌ها", en: "Projects" },
  },
  {
    id: "education",
    index: { fa: "۰۵", en: "05" },
    title: { fa: "تحصیلات", en: "Education" },
    nav: { fa: "تحصیلات", en: "Education" },
  },
  {
    id: "languages",
    index: { fa: "۰۶", en: "06" },
    title: { fa: "زبان‌ها", en: "Languages" },
    nav: { fa: "زبان‌ها", en: "Languages" },
  },
  {
    id: "contact",
    index: { fa: "۰۷", en: "07" },
    title: { fa: "تماس", en: "Contact" },
    nav: { fa: "تماس", en: "Contact" },
  },
] as const;

export type SectionId = (typeof navigation)[number]["id"];

export const experiences = [
  {
    company: {
      fa: "شرکت پژواک اندیشه فرزین",
      en: "Pezhvak Andisheh Farzin",
    },
    period: {
      fa: "۱۴۰۰ تاکنون",
      en: "1400 – Present",
    },
    roles: [
      "Front-End Developer",
      "Senior Front-End Developer",
      "Full Stack Developer",
    ],
    highlights: [
      {
        fa: "آغاز فعالیت به‌عنوان توسعه‌دهنده Front-End و پیشرفت تا جایگاه Full Stack Developer",
        en: "Started as a Front-End Developer and progressed to a Full Stack Developer role",
      },
      {
        fa: "توسعه و نگهداری رابط‌های کاربری مدرن و واکنش‌گرا",
        en: "Developed and maintained modern, responsive user interfaces",
      },
      {
        fa: "مشارکت در توسعه بخش‌های Front-End و Back-End محصولات نرم‌افزاری",
        en: "Contributed to the front-end and back-end of software products",
      },
      {
        fa: "پیاده‌سازی و یکپارچه‌سازی APIها",
        en: "Implemented and integrated APIs",
      },
      {
        fa: "مشارکت در بهبود ساختار فنی و کیفیت کد",
        en: "Contributed to improving technical structure and code quality",
      },
      {
        fa: "همکاری در طراحی معماری نرم‌افزار",
        en: "Collaborated on software architecture design",
      },
      {
        fa: "مشارکت در هدایت فنی و هماهنگی تیم توسعه",
        en: "Contributed to technical direction and coordination of the development team",
      },
    ],
  },
  {
    company: {
      fa: "شرکت وب ویان",
      en: "Web Vian",
    },
    period: {
      fa: "آبان ۱۳۹۹ تا اسفند ۱۳۹۹",
      en: "Aban 1399 – Esfand 1399",
    },
    roles: ["Front-End Developer"],
    highlights: [
      {
        fa: "توسعه و پیاده‌سازی رابط کاربری صفحات وب",
        en: "Developed and implemented user interfaces for web pages",
      },
      {
        fa: "تبدیل طرح‌های رابط کاربری به صفحات استاندارد و واکنش‌گرا",
        en: "Turned interface designs into standards-based, responsive pages",
      },
      {
        fa: "استفاده از HTML، CSS و JavaScript",
        en: "Used HTML, CSS, and JavaScript",
      },
      {
        fa: "رفع ایرادات ظاهری و بهبود تجربه کاربری",
        en: "Fixed visual issues and improved the user experience",
      },
    ],
  },
] as const;

export const projects = [
  {
    name: "HolistiCare",
    url: "https://holisticare.io/",
    role: {
      fa: "Full Stack Developer",
      en: "Full Stack Developer",
    },
    summary: {
      fa: "مشارکت در توسعه پلتفرم سلامت HolistiCare؛ پورتال وب کلینیک، API سمت سرور و اپ موبایل برای پروفایل سلامت، آزمایش و برنامه مراقبت.",
      en: "Contributed to the HolistiCare health platform: the clinic web portal, server API, and mobile app for health profiles, labs, and care plans.",
    },
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "i18next",
      "PWA",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "Stripe",
      "Capacitor",
      "OpenAI API",
    ],
    highlights: [
      {
        fa: "توسعه پورتال وب با React، TypeScript، Vite، Tailwind CSS و React Router",
        en: "Built the web portal with React, TypeScript, Vite, Tailwind CSS, and React Router",
      },
      {
        fa: "توسعه API با FastAPI، PostgreSQL، SQLAlchemy، Alembic و Pydantic",
        en: "Built APIs with FastAPI, PostgreSQL, SQLAlchemy, Alembic, and Pydantic",
      },
      {
        fa: "کار روی قابلیت‌های پروفایل سلامت، بیومارکر، ورود آزمایش، برنامه اقدام و گفت‌وگوی هوش مصنوعی",
        en: "Worked on health profile, biomarkers, lab import, action plans, and AI chat",
      },
      {
        fa: "یکپارچه‌سازی احراز هویت، پرداخت Stripe و اپ iOS و Android با Capacitor",
        en: "Integrated authentication, Stripe payments, and the iOS and Android app with Capacitor",
      },
      {
        fa: "رابط چندزبانه با i18next و تست با Vitest و Playwright",
        en: "Multilingual UI with i18next, and tests with Vitest and Playwright",
      },
    ],
  },
  {
    name: "SellGuru",
    role: {
      fa: "Front-End Developer",
      en: "Front-End Developer",
    },
    highlights: [
      {
        fa: "مشارکت در توسعه رابط کاربری محصول",
        en: "Contributed to development of the product interface",
      },
      {
        fa: "پیاده‌سازی و بهبود صفحات و کامپوننت‌ها",
        en: "Implemented and improved pages and components",
      },
      {
        fa: "توجه به طراحی واکنش‌گرا و تجربه کاربری",
        en: "Attention to responsive design and user experience",
      },
    ],
  },
  {
    name: "Codie AI",
    url: "https://codie.ai/",
    role: {
      fa: "Front-End Developer",
      en: "Front-End Developer",
    },
    highlights: [
      {
        fa: "مشارکت در توسعه رابط کاربری محصول مبتنی بر هوش مصنوعی",
        en: "Contributed to the interface of an AI-based product",
      },
      {
        fa: "پیاده‌سازی و بهبود کامپوننت‌ها و صفحات",
        en: "Implemented and improved components and pages",
      },
      {
        fa: "همکاری در یکپارچه‌سازی رابط کاربری با قابلیت‌های محصول",
        en: "Collaborated on integrating the interface with product capabilities",
      },
    ],
  },
] as const;

export const skillGroups = [
  {
    id: "frontend",
    title: { fa: "فرانت‌اند", en: "Front-End" },
    items: [
      "HTML5",
      "CSS3",
      "SCSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Vite",
      "React Router",
      "i18next",
      "Next.js",
      "Vue.js",
      "Redux",
      "Zustand",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Design",
      "PWA",
      "Capacitor",
      "Web Performance",
    ],
  },
  {
    id: "backend",
    title: { fa: "بک‌اند", en: "Back-End" },
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "PHP",
      "Laravel",
      "Python",
      "Django",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "Alembic",
      "C#",
      ".NET",
      "Java",
      "Spring Boot",
      "REST API",
      "GraphQL",
      "Microservices",
      "WebSocket",
    ],
  },
  {
    id: "database",
    title: { fa: "پایگاه داده", en: "Database" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "TypeORM"],
  },
  {
    id: "devops",
    title: { fa: "دواپس و ابر", en: "DevOps & Cloud" },
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "Linux",
      "Nginx",
      "CI/CD",
      "GitHub Actions",
      "Azure",
      "Google Cloud",
      "Monitoring & Logging",
    ],
  },
  {
    id: "architecture",
    title: { fa: "معماری", en: "Architecture" },
    items: [
      "Clean Architecture",
      "DDD",
      "SOLID",
      "Design Patterns",
      "System Design",
      "Scalable Architecture",
      "Event-Driven Architecture",
      "Caching",
      "Testing",
      "Vitest",
      "Playwright",
      "OWASP",
    ],
  },
  {
    id: "ai",
    title: { fa: "هوش مصنوعی", en: "AI" },
    items: [
      "Python for AI",
      "OpenAI API",
      "LLM Integration",
      "LangChain",
      "LangGraph",
      "Semantic Search",
      "Machine Learning Basics",
      "Computer Vision",
      "AI-powered Applications",
    ],
  },
] as const;

export const education = [
  {
    degree: {
      fa: "کارشناسی مهندسی کامپیوتر",
      en: "B.Sc. Computer Engineering",
    },
    school: {
      fa: "دانشگاه میبد",
      en: "Meybod University",
    },
    period: {
      fa: "سال ۱۴۰۰",
      en: "1400",
    },
  },
  {
    degree: {
      fa: "کارشناسی ارشد هوش مصنوعی",
      en: "M.Sc. Artificial Intelligence",
    },
    // نام دانشگاه را در fa و en وارد کنید. مقدار خالی نمایش داده نمی‌شود.
    school: {
      fa: "",
      en: "",
    },
    period: {
      fa: "۱۴۰۰ تاکنون",
      en: "1400 – Present",
    },
    status: {
      fa: "دانشجو",
      en: "Student",
    },
  },
] as const;

export const languages = [
  {
    name: { fa: "فارسی", en: "Persian" },
    level: { fa: "زبان مادری", en: "Native" },
  },
  {
    name: { fa: "انگلیسی", en: "English" },
    level: { fa: "متوسط", en: "Intermediate" },
  },
] as const;

export const ui = {
  skip: { fa: "رفتن به محتوا", en: "Skip to content" },
  navLabel: { fa: "ناوبری اصلی", en: "Main navigation" },
  openMenu: { fa: "باز کردن منو", en: "Open menu" },
  closeMenu: { fa: "بستن منو", en: "Close menu" },
  languageLabel: { fa: "انتخاب زبان", en: "Choose language" },
  themeToLight: { fa: "تغییر به حالت روشن", en: "Switch to light mode" },
  themeToDark: { fa: "تغییر به حالت تیره", en: "Switch to dark mode" },
  portfolio: { fa: "پرتفولیو شخصی", en: "Personal portfolio" },
  viewResume: { fa: "مشاهده رزومه", en: "View resume" },
  contactCta: { fa: "تماس با من", en: "Contact me" },
  printCta: { fa: "چاپ / ذخیره PDF", en: "Print / Save PDF" },
  backHome: { fa: "بازگشت به سایت", en: "Back to site" },
  backToTop: { fa: "بازگشت به بالای صفحه", en: "Back to top" },
  contactCard: { fa: "راه‌های ارتباطی", en: "Contact details" },
  focusTitle: { fa: "زمینه‌های فعالیت", en: "Areas of work" },
  viewProject: { fa: "مشاهده پروژه", en: "View project" },
  stack: { fa: "ابزارها", en: "Stack" },
  profile: { fa: "معرفی", en: "Profile" },
  phone: { fa: "تلفن", en: "Phone" },
  email: { fa: "ایمیل", en: "Email" },
  location: { fa: "محل سکونت", en: "Location" },
  contactIntro: {
    fa: "برای ارتباط، ایمیل یا شماره تلفن زیر در دسترس است.",
    en: "Email and phone are available below.",
  },
  printHint: {
    fa: "در پنجره چاپ، مقصد را Save as PDF بگذارید و Headers and footers را خاموش کنید. متن فارسی قابل انتخاب و جست‌وجو می‌ماند.",
    en: "In the print dialog, choose Save as PDF and turn off headers and footers. The text stays selectable and searchable.",
  },
  rights: { fa: "همه حقوق محفوظ است.", en: "All rights reserved." },
  notFoundTitle: { fa: "صفحه پیدا نشد", en: "Page not found" },
  notFoundBody: {
    fa: "این نشانی در سایت وجود ندارد.",
    en: "This address does not exist on the site.",
  },
  resumeNav: { fa: "رزومه", en: "Resume" },
  resumeExperience: { fa: "سوابق شغلی", en: "Experience" },
  resumeProjects: { fa: "پروژه‌های منتخب", en: "Selected projects" },
  resumeSkills: { fa: "مهارت‌ها", en: "Skills" },
  resumeEducation: { fa: "تحصیلات", en: "Education" },
  resumeLanguages: { fa: "زبان‌ها", en: "Languages" },
} as const;

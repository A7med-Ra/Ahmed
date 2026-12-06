import { Project } from "@/types";

export const projects: Project[] = [
  { id: "p1", category: "software", image: "/projects/1.jpg" },
  { id: "p2", category: "software", image: "/projects/2.jpg" },
  { id: "p3", category: "clean services", image: "/projects/3.jpg" },
  { id: "p4", category: "jewelry", image: "/projects/4.jpg" },
  { id: "p5", category: "marketing", image: "/projects/5.jpg" },
  {
    id: "silver-sparkle",
    category: "services",
    image: "",
    contentInProgress: true,
    glowClass: "bg-gradient-to-tr from-cyan-500/35 via-sky-400/25 to-blue-600/20",
    comingSoonTitle: { ar: "سيلفر سباركل", en: "Silver Sparkle" },
    comingSoonDescription: {
      ar: "تحويل عروض التنظيف التقليدية إلى هوية بصرية ورسائل بيعية تخطف العميل من أول نظرة.",
      en: "Turning traditional cleaning offers into a distinctive visual identity and sales messages that grab attention.",
    },
  },
  {
    id: "online-dental-store",
    category: "services",
    image: "",
    contentInProgress: true,
    glowClass: "bg-gradient-to-tr from-teal-400/35 via-cyan-500/25 to-blue-500/20",
    comingSoonTitle: { ar: "أونلاين دنتل ستور", en: "Online Dental Store" },
    comingSoonDescription: {
      ar: "تسويق وحدات وتجهيزات عيادات الأسنان بزاوية الراحة والموثوقية للطبيب.",
      en: "Marketing dental units and clinic equipment with a focus on reliability and trust for dentists.",
    },
  },
  {
    id: "alkhwarizmi",
    category: "software",
    image: "",
    contentInProgress: true,
    glowClass: "bg-gradient-to-tr from-emerald-500/35 via-teal-400/25 to-sky-600/20",
    comingSoonTitle: { ar: "الخوارزمي", en: "Alkhwarizmi" },
    comingSoonDescription: {
      ar: "من بيع أنظمة الكاشير والفواتير الإلكترونية وإدارة الفنادق إلى بيع راحة البال والسيطرة الكاملة على التشغيل.",
      en: "From selling cashier, e-invoicing, and hotel management software to selling peace of mind and full operational control.",
    },
  },
  {
    id: "ratib",
    category: "software",
    image: "",
    contentInProgress: true,
    glowClass: "bg-gradient-to-tr from-blue-600/35 via-indigo-500/20 to-amber-500/25",
    comingSoonTitle: { ar: "رتب", en: "Ratib" },
    comingSoonDescription: {
      ar: "تبسيط نظام إدارة مكاتب الاستقدام برسائل واضحة تخاطب أوجاع صاحب المكتب.",
      en: "Simplifying recruitment office management with clear messages for office owners.",
    },
  },
  {
    id: "alqimam-alshamikha",
    category: "services",
    image: "",
    contentInProgress: true,
    glowClass: "bg-gradient-to-tr from-red-600/40 via-rose-500/25 to-slate-800/30",
    comingSoonTitle: { ar: "معهد القمم الشامخة", en: "Al Qimam Al Shamikha Institute" },
    comingSoonDescription: {
      ar: "صياغة حملات متكاملة تجمع بين الوعي الصحي والعروض القوية لجذب المشتركين.",
      en: "Creating integrated campaigns that combine health awareness with strong offers to attract new members.",
    },
  },
];

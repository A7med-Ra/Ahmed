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
    comingSoonTitle: { ar: "سيلفر سباركل", en: "Silver Sparkle" },
    comingSoonDescription: {
      ar: "تحويل عروض التنظيف التقليدية إلى هوية بصرية ورسائل بيعية تخطف العميل من أول نظرة.",
      en: "Turning traditional cleaning offers into a distinctive visual identity and sales messages that grab attention.",
    },
  },
  {
    id: "online-delta-store",
    category: "services",
    image: "",
    contentInProgress: true,
    comingSoonTitle: { ar: "أونلاين دلتا ستور", en: "Online Delta Store" },
    comingSoonDescription: {
      ar: "تسويق كراسي وتجهيزات العيادات الطبية بزاوية الراحة والاحترافية للطبيب.",
      en: "Marketing medical clinic chairs and equipment around comfort and professionalism for doctors.",
    },
  },
  {
    id: "alkhwarizmi",
    category: "software",
    image: "",
    contentInProgress: true,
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
    comingSoonTitle: { ar: "معهد القمم الشامخة", en: "Al Qimam Al Shamikha Institute" },
    comingSoonDescription: {
      ar: "صياغة حملات متكاملة تجمع بين الوعي الصحي والعروض القوية لجذب المشتركين.",
      en: "Creating integrated campaigns that combine health awareness with strong offers to attract new members.",
    },
  },
];

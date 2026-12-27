export type Lang = "ar" | "en";

export const HOME_URL: Record<Lang, string> = { ar: "/", en: "/en/" };
export const ORDER_URL = "https://wa.me/966553000294";
/** The floating chat button uses a different number from the "Order now" buttons, as on the original site. */
export const WHATSAPP_CHAT_URL = "https://wa.me/966507495094";
/** Address pinned on the map in the contact section. */
export const MAP_ADDRESS = "3574 طريق عمر بن الخطاب الفرعي، 7595, Al Malaz, Riyadh 12842, Saudi Arabia";
export const MAP_URL =
  "https://www.google.com/maps/place/Sky+Colors+Advertising+Agency/@24.6537014,46.7488254,17z/data=!3m1!4b1!4m6!3m5!1s0x3e2f067f740b1653:0x3341dbd8c8c82693!8m2!3d24.6537014!4d46.7488254!16s%2Fg%2F11fylyv2yn";
export const SOCIAL_LINKS = [
  { id: "instagram", name: "instagram", className: "elementor-repeater-item-da68802", href: "https://www.instagram.com/skycolorksa" },
  { id: "tiktok", name: "tiktok", className: "elementor-repeater-item-50c4666", href: "https://www.tiktok.com/@skycolorksa" },
  { id: "tiktok-2", name: "tiktok", className: "elementor-repeater-item-e62050a", href: "https://www.tiktok.com/@skycolorksa" },
];

type NavItem = { label: string; hash?: string };
type SiteText = {
  skip: string;
  order: string;
  menu: NavItem[];
  footer: { about: string; rights: string; menu: NavItem[] };
};

export const site: Record<Lang, SiteText> = {
  ar: {
    skip: "تخطي إلى المحتوى",
    order: "اطلب منتجك الآن",
    menu: [
      { label: "الرئيسية" },
      { label: "من نحن", hash: "#about-us" },
      { label: "مراحل العمل", hash: "#work" },
      { label: "خاماتنا", hash: "#services" },
      { label: "منتاجاتنا", hash: "#products" },
      { label: "اراء العملاء", hash: "#client" },
      { label: "عملاؤنا", hash: "#our-client" },
      { label: "تواصل معنا", hash: "#contact" },
    ],
    footer: {
      about:
        "في سما الألوان نقدم للعملاء تجربة فريدة ومخصصة تتميز بالجودة العالية والإبداع في التخطيط والتصميم والتنفيذ. ونضمن توفير حلول تغليف فريدة ومميزة تساعد العملاء على الإبتكار المتجدد في سوقهم حيث تتحول الرؤية إلى تميز ملموس.",
      rights: "كل الحقوق محفوظة 2025 لشركة سما الألوان للدعاية و الإعلان",
      menu: [
        { label: "الرئيسية" },
        { label: "من نحن", hash: "#about-us" },
        { label: "مراحل العمل", hash: "#work" },
        { label: "آراء العملاء", hash: "#client" },
        { label: "عملاؤنا", hash: "#our-client" },
        { label: "تواصل معنا", hash: "#contact" },
      ],
    },
  },
  en: {
    skip: "Skip to content",
    order: "Order now",
    menu: [
      { label: "Home" },
      { label: "About us", hash: "#about-us" },
      { label: "Work stages", hash: "#work" },
      { label: "خاماتنا", hash: "#services" },
      { label: "Our products", hash: "#products" },
      { label: "Customer reviews", hash: "#client" },
      { label: "Our clients", hash: "#our-client" },
      { label: "Contact us", hash: "#contact" },
    ],
    footer: {
      about:
        "At Sama Alwan, we offer clients a unique and personalized experience characterized by high quality and creativity in planning, design, and execution. We guarantee to provide unique and distinctive packaging solutions that help clients innovate in their markets, transforming vision into tangible excellence.",
      rights: "All rights reserved 2025 to Sama Alwan Advertising and Publicity Company",
      menu: [
        { label: "Home" },
        { label: "About us", hash: "#about-us" },
        { label: "Work stages", hash: "#work" },
        { label: "آراء العملاء", hash: "#client" },
        { label: "Our clients", hash: "#our-client" },
        { label: "Contact us", hash: "#contact" },
      ],
    },
  },
};

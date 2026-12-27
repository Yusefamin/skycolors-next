import raw from "./content.json";

export type Lang = "ar" | "en";
export type Text = { ar: string; en: string };
export type Photo = { src: string; width: number; height: number };
export type MenuItem = { label: Text; link: string };

/** Everything that can be edited in the admin panel. Saved in content.json. */
export type Content = {
  general: {
    logo: Photo;
    footerLogo: Photo;
    orderButton: Text;
    orderPhone: string;
    chatPhone: string;
    mapAddress: string;
    mapLink: string;
    social: { network: string; url: string }[];
  };
  menu: { items: MenuItem[] };
  hero: { title: Text; text: Text; banner: Text; image: Photo };
  why: { title: Text; text: Text; image: Photo; offerTitle: Text; offers: { name: Text }[] };
  mission: { missionTitle: Text; missionText: Text; visionTitle: Text; visionText: Text };
  values: { title: Text; text: Text; image: Photo; items: { name: Text; icon: Photo }[] };
  stages: { title: Text; items: { title: Text; text: Text }[] };
  materials: { title: Text; text: Text; slides: { title: Text; text: Text; image: Photo | null }[] };
  products: {
    title: Text;
    text: Text;
    galleries: { title: Text; photos: (Photo | null)[] }[];
    boxesTitle: Text;
    boxes: { name: Text; image: Photo; popupTitle: Text; popupText: Text; photos: Photo[] }[];
  };
  equipment: { title: Text; text: Text; image: Photo };
  reviews: { title: Text; text: Text; photos: Photo[] };
  contact: { title: Text; addressTitle: Text; address: Text; hoursTitle: Text; hours: Text };
  banner: { text: Text; button: Text };
  footer: { text: Text; menu: MenuItem[]; rights: Text };
};

/** The same shape with every { ar, en } pair replaced by one language. */
export type Localized<T> = T extends Text ? string : T extends object ? { [K in keyof T]: Localized<T[K]> } : T;
export type SiteContent = Localized<Content>;

export function localize(content: Content, lang: Lang): SiteContent {
  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk);
    if (value === null || typeof value !== "object") return value;
    if ("ar" in value && "en" in value) return (value as Text)[lang];
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, walk(item)]));
  };
  return walk(content) as SiteContent;
}

export const getContent = (lang: Lang) => localize(raw as Content, lang);

export const HOME_URL: Record<Lang, string> = { ar: "/", en: "/en/" };
export const SKIP_LINK: Text = { ar: "تخطي إلى المحتوى", en: "Skip to content" };
export const whatsapp = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

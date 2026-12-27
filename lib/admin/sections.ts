import type { Content } from "@/content";

/**
 * Describes the form of every section. To make something new editable:
 * add it to content.json and content/index.ts, then add a field here.
 */
export type Field =
  | { kind: "text" | "long"; name: string; label: string; hint?: string }
  | { kind: "plain"; name: string; label: string; hint?: string; type?: "tel" | "url" }
  | { kind: "select"; name: string; label: string; options: [value: string, label: string][] }
  | { kind: "image"; name: string; label: string; hint?: string }
  | { kind: "photos"; name: string; label: string; hint?: string }
  | ListField;

export type ListField = {
  kind: "list";
  name: string;
  label: string;
  item: string;
  hint?: string;
  /** The number of items can't change. */
  fixed?: boolean;
  fields: Field[];
  empty?: () => unknown;
  /** Buttons on the page that bring an item into view, one per item (the last one also serves any further items). */
  opener?: string;
};

export type SectionKey = keyof Content;
export type Section = {
  key: SectionKey;
  label: string;
  about: string;
  fields: Field[];
  /** Where the section is in the page (CSS selector). */ target: string;
};

const text = () => ({ ar: "", en: "" });
const LINKS: [string, string][] = [
  ["", "Top of the home page"],
  ["#about-us", "Why Sky Colors"],
  ["#work", "Work stages"],
  ["#services", "Raw materials"],
  ["#products", "Products"],
  ["#client", "Customer reviews"],
  ["#our-client", "Our clients (no such section on the page)"],
  ["#contact", "Contact"],
];
const menuFields: Field[] = [
  { kind: "text", name: "label", label: "Label" },
  { kind: "select", name: "link", label: "Goes to", options: LINKS },
];

export const SECTIONS: Section[] = [
  {
    key: "general",
    label: "Logo and links",
    about: "Used across the whole site.",
    target: ".elementor-element-cee7512",
    fields: [
      { kind: "image", name: "logo", label: "Logo", hint: "Shown in the header, on white." },
      { kind: "image", name: "footerLogo", label: "Footer logo", hint: "Shown on dark blue, so use the white version." },
      { kind: "text", name: "orderButton", label: "Header button" },
      {
        kind: "plain",
        name: "orderPhone",
        label: "WhatsApp number for the order buttons",
        type: "tel",
        hint: "With the country code, for example 966553000294.",
      },
      { kind: "plain", name: "chatPhone", label: "WhatsApp number for the floating chat button", type: "tel" },
      {
        kind: "plain",
        name: "mapAddress",
        label: "Address pinned on the map",
        hint: "Written the way you would search for it in Google Maps.",
      },
      { kind: "plain", name: "mapLink", label: "Google Maps link", type: "url", hint: "Opens when someone clicks the address." },
      {
        kind: "list",
        name: "social",
        label: "Social links",
        item: "Link",
        empty: () => ({ network: "instagram", url: "" }),
        fields: [
          {
            kind: "select",
            name: "network",
            label: "Network",
            options: ["instagram", "tiktok", "snapchat", "facebook", "twitter", "youtube", "linkedin"].map((n) => [
              n,
              n[0].toUpperCase() + n.slice(1),
            ]),
          },
          { kind: "plain", name: "url", label: "Address", type: "url" },
        ],
      },
    ],
  },
  {
    key: "menu",
    label: "Main menu",
    about: "Links at the top of the page.",
    target: ".elementor-element-cee7512",
    fields: [{ kind: "list", name: "items", label: "Links", item: "Link", empty: () => ({ label: text(), link: "" }), fields: menuFields }],
  },
  {
    key: "hero",
    label: "Welcome",
    about: "The first thing visitors see.",
    target: ".elementor-element-17224aeb",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      { kind: "text", name: "banner", label: "Red banner" },
      { kind: "image", name: "image", label: "Picture", hint: "A PNG with a transparent background fits best." },
    ],
  },
  {
    key: "why",
    label: "Why Sky Colors",
    about: "Why customers choose you, and what you make.",
    target: ".elementor-element-c6923ec",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      { kind: "image", name: "image", label: "Picture" },
      { kind: "text", name: "offerTitle", label: "Title of the list" },
      {
        kind: "list",
        name: "offers",
        label: "What you offer",
        item: "Line",
        empty: () => ({ name: text() }),
        fields: [{ kind: "text", name: "name", label: "Text" }],
      },
    ],
  },
  {
    key: "mission",
    label: "Message and vision",
    about: "The two boxes with red borders.",
    target: ".elementor-element-3d0c4900",
    fields: [
      { kind: "text", name: "missionTitle", label: "Message title" },
      { kind: "long", name: "missionText", label: "Message text" },
      { kind: "text", name: "visionTitle", label: "Vision title" },
      { kind: "long", name: "visionText", label: "Vision text" },
    ],
  },
  {
    key: "values",
    label: "Values",
    about: "Five values with round icons.",
    target: ".elementor-element-35fc0a6c",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      { kind: "image", name: "image", label: "Picture" },
      {
        kind: "list",
        name: "items",
        label: "Values",
        item: "Value",
        fixed: true,
        fields: [
          { kind: "text", name: "name", label: "Name" },
          { kind: "image", name: "icon", label: "Icon" },
        ],
      },
    ],
  },
  {
    key: "stages",
    label: "Work stages",
    about: "The four steps from idea to delivery.",
    target: ".elementor-element-5be95a96, .elementor-element-797bc672",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      {
        kind: "list",
        name: "items",
        label: "Stages",
        item: "Stage",
        fixed: true,
        fields: [
          { kind: "text", name: "title", label: "Title" },
          { kind: "long", name: "text", label: "Text" },
        ],
      },
    ],
  },
  {
    key: "materials",
    label: "Raw materials",
    about: "The slider on a pink background.",
    target: ".elementor-element-79a6f2d9",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      {
        kind: "list",
        name: "slides",
        label: "Slides",
        item: "Slide",
        opener: ".materials-dots button",
        empty: () => ({ title: text(), text: text(), image: null }),
        fields: [
          { kind: "text", name: "title", label: "Title" },
          { kind: "long", name: "text", label: "Text" },
          { kind: "image", name: "image", label: "Picture" },
        ],
      },
    ],
  },
  {
    key: "products",
    label: "Products",
    about: "Product photos in tabs, and the paper boxes that open a gallery.",
    target: ".elementor-element-1f4e32f0",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      {
        kind: "list",
        name: "galleries",
        label: "Photo tabs",
        item: "Tab",
        opener: ".products [role=tab]",
        empty: () => ({ title: text(), photos: [] }),
        fields: [
          { kind: "text", name: "title", label: "Tab name" },
          { kind: "photos", name: "photos", label: "Photos", hint: "Three photos fit in each row." },
        ],
      },
      { kind: "text", name: "boxesTitle", label: "Name of the last tab", hint: "This tab shows the seven boxes below." },
      {
        kind: "list",
        name: "boxes",
        label: "Boxes that open a gallery",
        item: "Box",
        hint: "Click a box in the preview to see its gallery.",
        fixed: true,
        opener: ".products [role=tab]:last-child",
        fields: [
          { kind: "text", name: "name", label: "Name on the box" },
          { kind: "image", name: "image", label: "Picture on the box" },
          { kind: "text", name: "popupTitle", label: "Gallery title" },
          { kind: "long", name: "popupText", label: "Gallery text" },
          { kind: "photos", name: "photos", label: "Gallery photos" },
        ],
      },
    ],
  },
  {
    key: "equipment",
    label: "Equipment",
    about: "Printing machines and technology.",
    target: ".elementor-element-3de58ebc",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      { kind: "image", name: "image", label: "Picture" },
    ],
  },
  {
    key: "reviews",
    label: "Customer reviews",
    about: "Screenshots of Google reviews in a moving row.",
    target: ".elementor-element-23b63091, .elementor-element-1ad8141b",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "long", name: "text", label: "Text" },
      { kind: "photos", name: "photos", label: "Review screenshots" },
    ],
  },
  {
    key: "contact",
    label: "Contact",
    about: "Address and working hours beside the map. The map itself is in Logo and contact links.",
    target: ".elementor-element-48a62646",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "text", name: "addressTitle", label: "Address title" },
      { kind: "text", name: "address", label: "Address" },
      { kind: "text", name: "hoursTitle", label: "Working hours title" },
      { kind: "long", name: "hours", label: "Working hours" },
    ],
  },
  {
    key: "banner",
    label: "Order banner",
    about: "The red banner above the footer.",
    target: ".elementor-element-57cd0525",
    fields: [
      { kind: "text", name: "text", label: "Text" },
      { kind: "text", name: "button", label: "Button" },
    ],
  },
  {
    key: "footer",
    label: "Footer",
    about: "The dark blue area at the bottom.",
    target: ".elementor-element-0175dec",
    fields: [
      { kind: "long", name: "text", label: "Text" },
      { kind: "list", name: "menu", label: "Links", item: "Link", empty: () => ({ label: text(), link: "" }), fields: menuFields },
      { kind: "text", name: "rights", label: "Copyright line" },
    ],
  },
];

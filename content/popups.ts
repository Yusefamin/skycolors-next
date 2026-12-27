export type PopupImage = { src: string; width: number; height: number };
export type Popup = { id: string; title: { ar: string; en: string }; text: string; images: PopupImage[] };

// The original site shows the Arabic description in both languages.
export const popups: Popup[] = [
  {
    id: "chocolate",
    title: {
      ar: "علب الشوكولاتة الفاخرة",
      en: "علب الشوكولاتة الفاخرة",
    },
    text: "نقدّم علب شوكولاتة فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة لتمنح منتجاتك مظهرًا مميزًا يعكس قيمة علامتك التجارية. حلولنا في التغليف مصممة لتناسب الهدايا والمناسبات الخاصة وتضيف لمسة فخامة لا تُنسى.",
    images: [
      {
        src: "1_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "2_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "5_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "3_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "6_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "box_white_ultra-724x1024.webp",
        width: 212,
        height: 300,
      },
    ],
  },
  {
    id: "candy",
    title: {
      ar: "علب الحلويات",
      en: "candy boxes",
    },
    text: "نقدّم علب حلويات فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة لتحافظ على طزاجة الحلويات وتبرزها بشكل جذاب يعكس قيمة علامتك التجارية. حلولنا في التغليف مصممة خصيصًا للهدايا والمناسبات الخاصة، لتضيف لمسة فخامة لا تُنسى وتجربة مميزة من أول نظرة.",
    images: [
      {
        src: "6_transparent_wp-1-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "5_transparent_wp-1-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "4_transparent_wp-1-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "3_transparent_wp-1-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "2_transparent_wp-1-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "1_transparent_wp-1-723x1024.webp",
        width: 212,
        height: 300,
      },
    ],
  },
  {
    id: "oud",
    title: {
      ar: "علب العود",
      en: "Oud boxes",
    },
    text: "نقدّم علب عود فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة لتحافظ على قيمة العود وتمنحه عرضًا راقيًا يعكس فخامة علامتك التجارية. حلولنا في التغليف مصممة خصيصًا للهدايا والمناسبات الخاصة، لتضيف لمسة تميّز وفخامة لا تُنسى.",
    images: [
      {
        src: "6_transparent_wp-2-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "5_transparent_wp-2-768x512.webp",
        width: 300,
        height: 200,
      },
      {
        src: "4_transparent_wp-2-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "3_transparent_wp-2-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "2_transparent_wp-2-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "1_transparent_wp-2-682x1024.webp",
        width: 200,
        height: 300,
      },
    ],
  },
  {
    id: "meal",
    title: {
      ar: "علب وجبات",
      en: "Meal boxes",
    },
    text: "نقدّم علب وجبات فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة لتحافظ على جودة الطعام وتمنح وجباتك مظهرًا احترافيًا يعكس قيمة علامتك التجارية. حلولنا في التغليف مصممة لتناسب المطاعم وخدمات التوصيل والمناسبات المختلفة، وتضيف لمسة تميز وتجربة راقية لا تُنسى.",
    images: [
      {
        src: "1_web-724x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "2_web-683x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "3_web-683x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "4_web-683x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "1616_cut_wp-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "99_cut_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
    ],
  },
  {
    id: "cake",
    title: {
      ar: "علب الكيك",
      en: "cake boxes",
    },
    text: "نقدّم علب كيك فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة للحفاظ على الكيك بشكل آمن وجذاب، وتمنح منتجاتك مظهرًا مميزًا يعكس قيمة علامتك التجارية. حلولنا في التغليف مصممة لتناسب المناسبات الخاصة والهدايا، لتضيف لمسة فخامة وتجربة لا تُنسى من أول نظرة.",
    images: [
      {
        src: "22_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "11_transparent_wp-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "6_transparent_wp-3-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "5_transparent_wp-3-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "4_transparent_wp-4-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "3_compressed-723x1024.webp",
        width: 212,
        height: 300,
      },
    ],
  },
  {
    id: "distribution",
    title: {
      ar: "علب التوزيعات",
      en: "Distribution boxes",
    },
    text: "نقدّم علب توزيعات فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة لتمنح توزيعاتك مظهرًا راقيًا يعكس قيمة علامتك التجارية. حلولنا في التغليف مصممة خصيصًا للمناسبات والاحتفالات والهدايا، لتضيف لمسة فخامة وتجربة مميزة لا تُنسى.",
    images: [
      {
        src: "7_wp_transparent-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "6_wp_transparent-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "4_wp_transparent-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "3_wp_transparent-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "2_wp_transparent-723x1024.webp",
        width: 212,
        height: 300,
      },
      {
        src: "1_wp_transparent-723x1024.webp",
        width: 212,
        height: 300,
      },
    ],
  },
  {
    id: "honey",
    title: {
      ar: "علب العسل",
      en: "honey boxes",
    },
    text: "نقدّم علب عسل فاخرة بتصميمات عصرية وجودة عالية، تجمع بين الأناقة والمتانة للحفاظ على جودة العسل وتقديمه بشكل راقٍ يعكس قيمة علامتك التجارية. حلولنا في التغليف مصممة لتناسب الهدايا والمناسبات الخاصة، وتضيف لمسة فخامة وتجربة مميزة لا تُنسى.",
    images: [
      {
        src: "box_5_wp-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "box_4_wp-1-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "box_3_wp-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "box_2_wp-682x1024.webp",
        width: 200,
        height: 300,
      },
      {
        src: "box_1_wp-682x1024.webp",
        width: 200,
        height: 300,
      },
    ],
  },
];

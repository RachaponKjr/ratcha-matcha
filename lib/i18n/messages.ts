import type { Locale } from "./config";

const messages = {
  th: {
    title: "รัชชา",
    description: "ยินดีต้อนรับสู่รัชชา",
    language: "ภาษา",
    matchaRoute: { japan: "ญี่ปุ่น", thailand: "ไทย" },
    matchaHeadline: "มัทฉะนำเข้าจากญี่ปุ่น",
    matchaDescription: "กลิ่นหอมของชาเขียวและรสอูมามิละมุนในทุกจิบ",
    scrollHint: "เลื่อนลงเพื่อเปิดม่าน",
  },
  zh: {
    title: "Ratcha",
    description: "欢迎来到 Ratcha",
    language: "语言",
    matchaRoute: { japan: "日本", thailand: "泰国" },
    matchaHeadline: "从日本进口的抹茶",
    matchaDescription: "每一口都有清新的茶香与柔和的鲜味。",
    scrollHint: "向下滚动，拉开帷幕",
  },
  en: {
    title: "Ratcha",
    description: "Welcome to Ratcha",
    language: "Language",
    matchaRoute: { japan: "Japan", thailand: "Thailand" },
    matchaHeadline: "Matcha imported from Japan",
    matchaDescription: "Fresh green tea aroma and mellow umami in every sip.",
    scrollHint: "Scroll to open the curtain",
  },
} satisfies Record<Locale, { title: string; description: string; language: string; scrollHint: string; matchaRoute: { japan: string; thailand: string }; matchaHeadline: string; matchaDescription: string }>;

export function getMessages(locale: Locale) {
  return messages[locale];
}

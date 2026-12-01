export const locales = ["th", "zh", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "th";
export const localeCookie = "NEXT_LOCALE";

export const languageTags = {
  th: "th",
  zh: "zh-Hans",
  en: "en",
} satisfies Record<Locale, string>;

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function detectLocale(acceptLanguage: string | null): Locale {
  const preferences = (acceptLanguage ?? "").split(",").map((entry) => {
    const [tag, ...parameters] = entry.trim().toLowerCase().split(";");
    const weight = parameters.map((parameter) => parameter.trim())
      .find((parameter) => parameter.startsWith("q="));

    const quality = weight === undefined ? 1 : Number(weight.slice(2));
    return {
      language: tag.trim().split("-")[0],
      quality: quality > 0 && quality <= 1 ? quality : 0,
    };
  });

  preferences.sort((a, b) => b.quality - a.quality);
  for (const { language, quality } of preferences) {
    if (quality > 0 && isLocale(language)) return language;
  }

  return defaultLocale;
}

export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//") || /[\\\s]/.test(href)) {
    throw new Error("Expected an internal path starting with a single slash.");
  }

  const [pathname] = href.split(/[?#]/, 1);
  const currentLocale = pathname.split("/")[1];
  const path = isLocale(currentLocale) ? href.slice(currentLocale.length + 1) : href;

  const suffix = path.startsWith("/?") || path.startsWith("/#") ? path.slice(1) : path;
  return `/${locale}${suffix === "/" ? "" : suffix}`;
}

"use client";

import { isLocale, languageTags, localeCookie, locales, type Locale } from "@/lib/i18n/config";
import { useLocaleRouter } from "@/lib/i18n/navigation";

const names = { th: "ไทย", zh: "简体中文", en: "English" } satisfies Record<Locale, string>;

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const router = useLocaleRouter();

  function changeLanguage(value: string) {
    if (!isLocale(value)) return;

    const { pathname, search, hash, protocol } = window.location;
    const secure = protocol === "https:" ? "; Secure" : "";
    document.cookie = `${localeCookie}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    router.replace(pathname + search + hash, { scroll: false }, value);
  }

  return (
    <label className="flex items-center gap-2">
      {label}
      <select
        className="rounded-md border bg-background px-3 py-2 text-foreground"
        value={locale}
        onChange={(event) => changeLanguage(event.target.value)}
      >
        {locales.map((language) => (
          <option key={language} value={language} lang={languageTags[language]}>
            {names[language]}
          </option>
        ))}
      </select>
    </label>
  );
}

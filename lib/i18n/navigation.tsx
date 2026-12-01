"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { defaultLocale, isLocale, localizeHref, type Locale } from "./config";

function useLocale(): Locale {
  const { locale } = useParams<{ locale?: string }>();
  return isLocale(locale) ? locale : defaultLocale;
}

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href" | "locale"> & {
  href: string;
  locale?: Locale;
};

export function LocaleLink({ href, locale, ...props }: LocaleLinkProps) {
  const currentLocale = useLocale();
  return <Link {...props} href={localizeHref(href, locale ?? currentLocale)} />;
}

export function useLocaleRouter() {
  const router = useRouter();
  const locale = useLocale();

  return {
    ...router,
    push(href: string, options?: Parameters<typeof router.push>[1], targetLocale = locale) {
      router.push(localizeHref(href, targetLocale), options);
    },
    replace(href: string, options?: Parameters<typeof router.replace>[1], targetLocale = locale) {
      router.replace(localizeHref(href, targetLocale), options);
    },
    prefetch(href: string, options?: Parameters<typeof router.prefetch>[1], targetLocale = locale) {
      router.prefetch(localizeHref(href, targetLocale), options);
    },
  };
}

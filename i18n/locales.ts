export const locales = {
  ru: "Русский",
  en: "English",
} as const;

export type Locale = keyof typeof locales;

export function localizedPath(locale: Locale, path: `/${string}`) {
  return locale === "ru" ? path : `/${locale}${path}`;
}

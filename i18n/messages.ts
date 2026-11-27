import { setupI18n, type AllMessages } from "@lingui/core";
import en from "./en.json";
import type { Locale } from "./locales";
import { templates } from "./templates";

const messages: AllMessages = {
  ru: templates.ru,
  en: {
    // Plain strings are single-token Lingui messages. Templates carry interpolation tokens.
    ...Object.fromEntries(Object.entries(en).map(([id, text]) => [id, [text]])),
    ...templates.en,
  },
};

const translators = {
  ru: createTranslator("ru"),
  en: createTranslator("en"),
};

function createTranslator(locale: Locale) {
  const i18n = setupI18n({ locale, messages, missing: (_locale, id) => id });
  return (id: string, values?: Record<string, unknown>) => i18n._(id, values);
}

export function getTranslator(locale: Locale) {
  return translators[locale];
}

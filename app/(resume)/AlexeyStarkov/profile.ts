import type { Locale } from "i18n/locales";

export const alexeyPath = "/AlexeyStarkov/";
export const alexeyName = "Алексей Старков";
export const alexeyRole = "Backend-разработчик";
export const alexeyStack = "Java / Spring Boot";

export const alexeyPortrait: {
  src?: string;
  initials: Record<Locale, string>;
} = {
  src: "/portraits/alexey-studio.webp",
  initials: { ru: "АС", en: "AS" },
};

export const alexeyPdf = {
  ru: `${alexeyPath}resume_ru.pdf`,
  en: `${alexeyPath}resume_en.pdf`,
} satisfies Record<Locale, string>;

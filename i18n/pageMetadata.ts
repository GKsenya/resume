import type { Metadata } from "next";
import { getTranslator } from "./messages";
import type { Locale } from "./locales";

type ContentPage = "home" | "ksenia" | "georgiy" | "alexey";

const content: Record<ContentPage, { title: string; description?: string }> = {
  home: { title: "Резюме разработчиков · Starkdev" },
  ksenia: {
    title: "Ксения Старкова | Frontend Developer — React, TypeScript",
    description:
      "Резюме Ксении Старковой: React, TypeScript, проекты БКС, WHOOSH и Московской биржи. Опыт работы, навыки, образование и контакты.",
  },
  georgiy: {
    title: "Георгий Старков · iOS-разработчик",
    description:
      "Резюме Георгия Старкова: опыт разработки iOS-приложений, проекты, навыки, образование и контакты.",
  },
  alexey: {
    title: "Алексей Старков · Backend-разработчик (Java / Spring Boot)",
    description:
      "Резюме Алексея Старкова: разработка на Java и Spring Boot, проекты, навыки, образование и контакты.",
  },
};

export function pageMetadata(locale: Locale, page: ContentPage): Metadata {
  const t = getTranslator(locale);
  const { title, description } = content[page];
  return { title: t(title), description: description && t(description) };
}

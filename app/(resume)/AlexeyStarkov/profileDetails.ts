import type { Locale } from "i18n/locales";
import { getTranslator } from "i18n/messages";
import { formatResumePeriod } from "i18n/period";
import { getPeriod } from "utils";

export function getAlexeyDetails(locale: Locale) {
  const t = getTranslator(locale);
  const age = formatResumePeriod(locale, getPeriod("1970-10-17"), true);
  const birthDate = locale === "ru" ? "17 октября 1970" : "October 17, 1970";

  return {
    currentJob: {
      name: t("ООО «Амбрелла Альянс»"),
      position: "Web Developer",
      fromTo: `11/2021 — ${t("настоящее время")}`,
      period: formatResumePeriod(locale, getPeriod("2021-11-01")),
    },
    facts: [
      {
        title: t("Личные данные"),
        rows: [
          [t("Дата рождения"), `${birthDate} (${age})`],
          [t("Гражданство"), t("Российская Федерация")],
          [t("Место проживания"), t("Россия, г. Иркутск")],
        ],
      },
      {
        title: t("Условия работы"),
        rows: [
          [t("Занятость"), t("Полная")],
          [t("Тип занятости"), t("Удаленная работа")],
          [t("Готовность к переезду"), t("Да")],
          [t("Английский язык"), `A2‑B1 · ${t("чтение техдокументации")}`],
        ],
      },
    ] as const,
  };
}

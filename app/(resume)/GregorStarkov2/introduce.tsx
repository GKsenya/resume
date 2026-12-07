"use client";

import { formatResumePeriod } from "i18n/period";
import { useResumeLocale, useTranslate } from "i18n/provider";

import { getPeriod } from "utils";
import { ProfileFacts } from "../profileFacts";
import { ProfileHeader } from "../profileHeader";
import styles from "./resume.module.css";

const resumePdfByLocale = {
  ru: "/GregorStarkov/Резюме_Старков_Г.А.pdf",
  en: "/GregorStarkov/Georgiy_Starkov_Resume_EN.pdf",
};

export function Introduce() {
  const t = useTranslate();
  const locale = useResumeLocale();
  const age = formatResumePeriod(locale, getPeriod("1996-05-02"), true);
  const factGroups = [
    {
      title: t("Личные данные"),
      rows: [
        [t("Дата рождения"), t("02 мая 1996 ({age})", { age })],
        [t("Гражданство"), t("Российская Федерация")],
        [t("Место проживания"), t("Россия, г. Иркутск")],
      ],
    },
    {
      title: t("Условия работы"),
      rows: [
        [t("Занятость"), t("Полная")],
        [t("Тип занятости"), t("Удаленная работа")],
        [t("Готовность к переезду"), t("Новосибирск")],
      ],
    },
  ] as const;

  return (
    <section
      id="introduce"
      aria-labelledby="name"
      tabIndex={-1}
      className={styles.introduce}
    >
      <div className={styles.container}>
        <ProfileHeader
          name={t("Старков Георгий Алексеевич")}
          role={t("iOS-разработчик")}
          portrait={{
            src: "/portraits/georgiy-studio.webp",
            alt: t("Георгий Старков"),
            width: 1145,
            height: 1374,
          }}
          pdfHref={resumePdfByLocale[locale]}
          externalContactsInNewTab
        />
      </div>
      <ProfileFacts
        className={`${styles.container} ${styles.factsWrap}`}
        groups={factGroups}
      />
    </section>
  );
}

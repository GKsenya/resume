"use client";

import { formatResumePeriod } from "i18n/period";
import { useResumeLocale, useTranslate } from "i18n/provider";

import { Image } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import { ContactLinks } from "./contacts";
import { getPeriod } from "utils";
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
      items: [
        [t("Дата рождения"), t("02 мая 1996 ({age})", { age })],
        [t("Гражданство"), t("Российская Федерация")],
        [t("Место проживания"), t("Россия, г. Иркутск")],
      ],
    },
    {
      title: t("Условия работы"),
      items: [
        [t("Занятость"), t("Полная")],
        [t("Тип занятости"), t("Удаленная работа")],
        [t("Готовность к переезду"), t("Новосибирск")],
      ],
    },
  ];

  return (
    <section
      id="introduce"
      aria-labelledby="name"
      tabIndex={-1}
      className={styles.introduce}
    >
      <div className={styles.hero}>
        <div className={`${styles.container} ${styles.heroLayout}`}>
          <div className={styles.profile}>
            <Image
              className={styles.portrait}
              src="/portraits/georgiy-studio.webp"
              alt={t("Георгий Старков")}
              width={1145}
              height={1374}
            />
            <div className={styles.profileDetails}>
              <p className={styles.specialty}>{t("iOS-разработчик")}</p>
              <h1 id="name">{t("Георгий Алексеевич\nСтарков")}</h1>
              <a
                className={styles.download}
                href={resumePdfByLocale[locale]}
                download
                title={t("Скачать резюме (PDF)")}
              >
                <IconDownload size={20} aria-hidden="true" />
                {t("Скачать PDF")}
              </a>
            </div>
          </div>
          <div className={styles.heroActions}>
            <ContactLinks />
          </div>
        </div>
      </div>
      <div className={styles.factsSection}>
        <div className={`${styles.container} ${styles.factsWrap}`}>
          {factGroups.map(({ title, items }) => (
            <div key={title}>
              <h2>{title}</h2>
              <dl className={styles.facts}>
                {items.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

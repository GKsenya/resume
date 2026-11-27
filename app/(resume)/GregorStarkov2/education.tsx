"use client";

import { useTranslate } from "i18n/provider";

import { EducationItem } from "./educationCard";
import { ResumeSection } from "./section";

import styles from "./resume.module.css";

export const Education = () => {
  const t = useTranslate();
  return (
    <ResumeSection id="education" title={t("Образование")}>
      <ol className={styles.education} role="list">
        <EducationItem
          institution={t("МБОУ СОШ 40")}
          period="2003-2014"
          education={t("Среднее полное (11&nbsp;классов)")}
          city={t("Иркутск")}
        />
        <EducationItem
          faculty={t("Факультет информатики, сервиса и рекламы")}
          institution={t("Байкальский государственный университет")}
          period="2016-2017"
          name={t("Менеджмент по общему профилю")}
          education={t("Неоконченное высшее (1&nbsp;курс)")}
          city={t("Иркутск")}
        />
        <EducationItem
          institution="GeekBrains"
          period="2018-2019"
          name={t("iOS разработчик")}
          isOnline={true}
        />
        <EducationItem
          institution="SwiftBook"
          period="2018-2019"
          name={t("iOS разработка приложений")}
          isOnline={true}
        />
        <EducationItem
          institution="Udemy"
          period="2019-2020"
          name="iOS Development bootcamp"
          isOnline={true}
        />
      </ol>
    </ResumeSection>
  );
};

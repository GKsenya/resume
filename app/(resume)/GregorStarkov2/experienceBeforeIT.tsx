"use client";

import { useTranslate } from "i18n/provider";

import { Stack, Text } from "@mantine/core";
import { ResumeSection } from "./section";
import { CompanyCard } from "./company";

import styles from "./resume.module.css";

export const ExperienceBeforeIT = () => {
  const t = useTranslate();
  return (
    <ResumeSection id="experience-before-IT" title={t("Опыт работы до IT")}>
      <article className={styles.job}>
        <CompanyCard
          fromTo="01/2013 - 03/2018"
          period={t("5 лет и 3 месяца")}
          name={t("МТС")}
          position={t(
            "Специалист по прямым продажам услуг фиксированного бизнеса",
          )}
          city={t("Иркутск")}
          link="https://mts.ru/personal"
        />
        <Stack className={styles.duties}>
          <Text fw={600}>{t("Обязанности:")}</Text>
          <ul className={styles.dutyList}>
            <li>
              {t(
                "Поиск клиентов и проведение переговоров для подключения к услугам домашнего интернета и телевидения.",
              )}
            </li>
            <li>
              {t(
                'Проведение тренингов: “Холодные продажи”, “Клиентоориентированность”, “Методология DISC”, “SPIN-продажи”, "Работа с возражениями".',
              )}
            </li>
            <li>
              {t(
                "Управление агентской сетью (4 человека) для выполнения ежемесячного плана продаж.",
              )}
            </li>
            <li>{t("Участие в управленческих поединках.")}</li>
          </ul>
          {t(
            "Победитель чемпионата по продажам в макрорегионе Дальний Восток в 2015 году (Иркутск, Улан-Удэ, Чита, Благовещенск, Хабаровск, Владивосток).",
          )}
        </Stack>
      </article>
    </ResumeSection>
  );
};

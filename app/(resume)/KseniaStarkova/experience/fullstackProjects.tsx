"use client";

import { useTranslate } from "i18n/provider";

import { List, ListItem, Stack, Text } from "@mantine/core";
import { Project } from "../project";

export const FullstackProjects = () => {
  const t = useTranslate();
  return (
    <Stack gap="xl">
      <Project
        name={t("Сервис учёта рабочего времени сотрудников")}
        fullstack
        subtitle={t("Внутренний сервис компании")}
        goal={t(
          "Создание сервиса оценки уровня вовлеченности сотрудников в проектную деятельность",
        )}
        technologies={[
          "React",
          "TypeScript",
          "React-Query",
          "Styled Components",
          "amcharts",
          "MaterialUI",
          "vite",
          "express",
          "Keycloak",
          "SQL",
          "ldapjs",
          "Docker",
          "Gitlab CI",
        ]}
        description={
          <Stack gap="xs">
            <Text fw={300}>
              {t(
                "Разработала, внедрила и сопровождала внутренний сервис для анализа вовлеченности сотрудников в проектную деятельность на основе тайм-репортов. Система позволяет оценивать участие сотрудников в коммерческих проектах, используя данные из Redmine.",
              )}
            </Text>
            <Text>{t("Основные задачи:")}</Text>
            <List>
              <ListItem>
                {t("Разработка интерактивного интерфейса, включая:")}
                <List>
                  <ListItem>
                    {t(
                      "Сводную таблицу, где поля - это проекты, а записи - сотрудники компании, с возможностью фильтрации периода запрашиваемых данных и группировки по отделам",
                    )}
                  </ListItem>
                  <ListItem>
                    {t(
                      "Графики, отображающие уровень вовлеченности сотрудников в коммерческую деятельность, распределение по проектам, помесячное количество отпусков",
                    )}
                  </ListItem>
                  <ListItem>
                    {t(
                      "Детализацию по отделам: численность, распределение по проектам, доля коммерческой разработки",
                    )}
                  </ListItem>
                </List>
              </ListItem>
              <ListItem>
                {t(
                  "Интеграция с Redmine для автоматизированного сбора данных о трудозатратах",
                )}{" "}
              </ListItem>
              <ListItem>
                {t(
                  "Разработка backend-части на Express.js с аутентификацией через Keycloak и LDAP",
                )}
              </ListItem>
              <ListItem>
                {t(
                  "Развертывание и публикация сервиса на внутренних серверах компании с использованием Docker и GitLab CI",
                )}
              </ListItem>
            </List>
          </Stack>
        }
      />
    </Stack>
  );
};

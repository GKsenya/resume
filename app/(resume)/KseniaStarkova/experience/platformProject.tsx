"use client";

import { useTranslate } from "i18n/provider";

import { List, ListItem, Stack, Text } from "@mantine/core";
import { Project, ReadMoreLink } from "../project";

const platformUrl = "https://platform.intabia.ru/";

export const PlatformProject = () => {
  const t = useTranslate();
  return (
    <Project
      name={t("Интабия Платформа")}
      link={platformUrl}
      additionalInfo={
        <ReadMoreLink url={platformUrl} label={t("Посмотреть результат")} />
      }
      subtitle={t("Продуктовый сайт платформы для командной работы")}
      goal={t(
        "Создание лендинга для Интабия Платформы, объединяющей чат, видеоконференции, документы, диск, календарь и трекер задач.",
      )}
      technologies={[
        "Astro",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "WordPress REST API",
        "Node.js",
      ]}
      description={
        <Stack gap="xs">
          <Text>
            {t(
              "Разработала сайт с нуля. На основе готовых макетов части главной страницы спроектировала остальные секции и внутренние страницы сайта.",
            )}
          </Text>
          <Text>{t("Основные задачи:")}</Text>
          <List>
            <ListItem>
              {t(
                "Доработать дизайн главной страницы и спроектировать внутренние страницы в едином стиле.",
              )}
            </ListItem>
            <ListItem>
              {t(
                "Интегрировать блог с WordPress, добавить пагинацию и доработать отображение статей на главной и на страницах публикаций.",
              )}
            </ListItem>
            <ListItem>
              {t(
                "Настроить работу лайков и просмотров в блоге для тестовой и рабочей версий сайта.",
              )}
            </ListItem>
            <ListItem>
              {t(
                "Оптимизировать сайт для повышения видимости в поисковой выдаче.",
              )}
            </ListItem>
          </List>
        </Stack>
      }
    />
  );
};

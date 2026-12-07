"use client";

import { useTranslate } from "i18n/provider";

import { IconArrowUpRight, IconChevronDown } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import type { Project as SharedProject } from "components";
import { ProjectTechnologies } from "../projectTechnologies";
import { Gallery } from "./gallery";
import styles from "./resume.module.css";

type ProjectProps = ComponentProps<typeof SharedProject> & {
  aiTools?: readonly string[];
};

export function Project({
  name,
  subtitle,
  link,
  goal,
  architecture,
  technologies,
  aiTools,
  description,
  imgUrls,
  additionalInfo,
}: ProjectProps) {
  const t = useTranslate();
  const groups = [
    { label: t("Архитектура"), items: architecture ? [architecture] : [] },
    ...(Array.isArray(technologies)
      ? [{ label: t("Стек"), items: technologies }]
      : [
          { label: t("Языки"), items: technologies?.languages ?? [] },
          { label: t("UI-библиотеки"), items: technologies?.uiLibraries ?? [] },
          { label: t("Фреймворки"), items: technologies?.frameworks ?? [] },
        ]),
    { label: t("Инструменты ИИ"), items: aiTools ?? [] },
  ];

  return (
    <article className={styles.project}>
      <div>
        <div className={styles.projectPreview}>
          <p className={styles.projectSubtitle}>{subtitle}</p>
          <h4>
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer">
                {name} <IconArrowUpRight size={18} aria-hidden="true" />
              </a>
            ) : (
              name
            )}
          </h4>
          <p>{goal}</p>
          <ProjectTechnologies groups={groups} />
          {additionalInfo && (
            <div className={styles.projectLinks}>{additionalInfo}</div>
          )}
          {imgUrls?.length ? (
            <Gallery
              label={t("Скриншоты проекта")}
              thumbnails
              items={imgUrls.map((src, index) => ({
                src,
                caption: t("{name} · скриншот {number}", {
                  name,
                  number: index + 1,
                }),
              }))}
            />
          ) : null}
        </div>
      </div>
      {description && (
        <details className={styles.details}>
          <summary>
            {t("Подробнее") + " "}
            <span className={styles.srOnly}>
              {t("о проекте") + " "}
              {name}
            </span>
            <IconChevronDown size={19} aria-hidden="true" />
          </summary>
          <div className={styles.description}>{description}</div>
        </details>
      )}
    </article>
  );
}

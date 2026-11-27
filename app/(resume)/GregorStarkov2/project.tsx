"use client";

import { useTranslate } from "i18n/provider";

import { IconArrowUpRight, IconChevronDown } from "@tabler/icons-react";
import type { ComponentProps } from "react";
import type { Project as SharedProject } from "components";
import { Gallery } from "./gallery";
import styles from "./resume.module.css";

type ProjectProps = ComponentProps<typeof SharedProject>;

export function Project({
  name,
  subtitle,
  link,
  goal,
  architecture,
  technologies,
  description,
  imgUrls,
  additionalInfo,
}: ProjectProps) {
  const t = useTranslate();
  const groups = (
    Array.isArray(technologies)
      ? [{ label: t("Стек"), items: technologies }]
      : [
          { label: t("Языки"), items: technologies?.languages ?? [] },
          { label: t("UI-библиотеки"), items: technologies?.uiLibraries ?? [] },
          { label: t("Фреймворки"), items: technologies?.frameworks ?? [] },
        ]
  ).filter(({ items }) => items.length > 0);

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
          {architecture && (
            <p className={styles.architecture}>
              {t("Архитектура ·") + " "}
              {architecture}
            </p>
          )}
          {groups.length > 0 && (
            <dl className={styles.techStack}>
              {groups.map(({ label, items }) => (
                <div key={label} className={styles.techGroup}>
                  <dt>{label}</dt>
                  <dd>
                    <ul>
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          )}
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

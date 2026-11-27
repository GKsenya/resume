"use client";

import { useTranslate } from "i18n/provider";

import { IconArrowUpRight, IconChevronDown } from "@tabler/icons-react";
import { ReactNode } from "react";
import styles from "./resume.module.css";

type ProjectProps = {
  name: string;
  fullstack?: boolean;
  subtitle: string;
  link?: string;
  goal: string;
  technologies: string[];
  description: ReactNode;
  additionalInfo?: ReactNode;
};

export function Project({
  name,
  fullstack = false,
  subtitle,
  link,
  goal,
  technologies,
  description,
  additionalInfo,
}: ProjectProps) {
  const t = useTranslate();
  return (
    <article className={styles.project}>
      <div className={styles.projectLead}>
        <div className={styles.projectPreview}>
          <div className={styles.projectTop}>
            <span className={styles.eyebrow}>{subtitle}</span>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                aria-label={t("Открыть сайт {name}", { name })}
              >
                <IconArrowUpRight size={22} />
              </a>
            )}
          </div>
          <h3>{name}</h3>
          <p className={styles.projectGoal}>{goal}</p>
          <p className={styles.role}>
            {fullstack ? t("Fullstack-разработка") : t("Frontend-разработка")}
          </p>
          <ul className={styles.tags} aria-label={t("Технологии")}>
            {technologies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {additionalInfo && (
            <div className={styles.caseLink}>{additionalInfo}</div>
          )}
        </div>
      </div>
      <details className={styles.details}>
        <summary>
          {t("Подробнее") + " "}
          <span className={styles.srOnly}>
            {t("о проекте") + " "}
            {name}
          </span>
          <IconChevronDown size={18} />
        </summary>
        <div className={styles.projectDescription}>{description}</div>
      </details>
    </article>
  );
}

export function ReadMoreLink({ url, label }: { url: string; label?: string }) {
  const t = useTranslate();
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {label ?? t("Кейс проекта")}{" "}
      <IconArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

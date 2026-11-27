"use client";

import { useTranslate } from "i18n/provider";

import type { EducationItem as EducationItemProps } from "types";
import styles from "./resume.module.css";

export function EducationItem({
  institution,
  period,
  name,
  faculty,
  education,
  city,
  isOnline,
}: EducationItemProps) {
  const t = useTranslate();
  return (
    <li className={styles.study}>
      <p className={styles.period}>{period}</p>
      <h3>{institution}</h3>
      {name && <p>{name}</p>}
      {faculty && <p>{faculty}</p>}
      {education && <p>{education.replaceAll("&nbsp;", "\u00a0")}</p>}
      {city && <p>{city}</p>}
      {isOnline && <p>{t("Онлайн")}</p>}
    </li>
  );
}

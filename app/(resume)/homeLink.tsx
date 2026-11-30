"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { localizedPath } from "i18n/locales";
import { useResumeLocale, useTranslate } from "i18n/provider";
import Link from "next/link";
import styles from "./homeLink.module.css";

export function HomeLink() {
  const locale = useResumeLocale();
  const t = useTranslate();
  const label = t("На главную страницу");

  return (
    <Link
      aria-label={label}
      className={styles.link}
      href={localizedPath(locale, "/")}
      title={label}
    >
      <IconArrowLeft size={22} aria-hidden="true" />
    </Link>
  );
}

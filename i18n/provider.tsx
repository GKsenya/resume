"use client";

import { IconChevronDown, IconLanguage } from "@tabler/icons-react";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { locales, localizedPath, type Locale } from "./locales";
import { getTranslator } from "./messages";
import styles from "./languageSelect.module.css";

const LocaleContext = createContext<{
  locale: Locale;
  path: `/${string}`;
}>({ locale: "ru", path: "/" });

export function useResumeLocale() {
  return useContext(LocaleContext).locale;
}

export function useTranslate() {
  return getTranslator(useResumeLocale());
}

export function LocalizedPage({
  locale,
  path,
  children,
}: {
  locale: Locale;
  path: `/${string}`;
  children: ReactNode;
}) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = locale;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, path }}>
      <div lang={locale}>{children}</div>
    </LocaleContext.Provider>
  );
}

export function LanguageSelect({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { locale, path } = useContext(LocaleContext);
  const t = getTranslator(locale);

  return (
    <div
      className={className ? `${styles.wrapper} ${className}` : styles.wrapper}
      data-compact={compact}
    >
      <IconLanguage
        className={styles.languageIcon}
        aria-hidden="true"
        size={17}
        stroke={1.7}
      />
      <select
        className={styles.select}
        aria-label={t("Язык сайта")}
        value={locale}
        onChange={(event) => {
          const selected = event.target.value as Locale;
          window.location.assign(
            localizedPath(selected, path) + window.location.hash,
          );
        }}
      >
        {Object.entries(locales).map(([code, name]) => (
          <option key={code} value={code} lang={code} aria-label={name}>
            {compact ? code.toUpperCase() : name}
          </option>
        ))}
      </select>
      <IconChevronDown
        className={styles.chevron}
        aria-hidden="true"
        size={16}
        stroke={1.7}
      />
    </div>
  );
}

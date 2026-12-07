"use client";

import { LanguageSelect, useTranslate } from "i18n/provider";

import { IconBrandApple, IconMenu2, IconX } from "@tabler/icons-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { HomeLink } from "../homeLink";
import styles from "./resume.module.css";

const defaultSections = [
  ["introduce", "Главная"],
  ["experience", "Опыт работы"],
  ["experience-before-IT", "Опыт до IT"],
  ["skills", "Навыки"],
  ["education", "Образование"],
  ["certificates", "Сертификаты"],
  ["feedback", "Рекомендации"],
  ["contacts", "Контакты"],
] as const;

export function Navigation({
  sections = defaultSections,
  brand,
  navigationId = "gregor-resume-navigation",
}: {
  sections?: readonly (readonly [string, string])[];
  brand?: ReactNode;
  navigationId?: string;
} = {}) {
  const t = useTranslate();
  const rowRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0][0]);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const header = row?.parentElement;
    const brand = brandRef.current;
    const menu = menuRef.current;
    if (!row || !header || !brand || !menu) return;
    const links = Array.from(menu.querySelectorAll("a"));

    const update = () => {
      const linkWidth = links.reduce(
        (width, link) => width + link.offsetWidth,
        0,
      );
      const linkGap = parseFloat(getComputedStyle(menu).columnGap);
      const rowStyle = getComputedStyle(row);
      const startGutter = parseFloat(rowStyle.marginInlineStart);
      const endGutter = parseFloat(rowStyle.marginInlineEnd);
      const languageSpace = parseFloat(
        getComputedStyle(header).getPropertyValue("--language-space"),
      );
      const availableWidth =
        header.clientWidth - startGutter - Math.max(endGutter, languageSpace);
      const needsMenu =
        brand.offsetWidth +
          parseFloat(rowStyle.columnGap) +
          linkWidth +
          linkGap * (links.length - 1) >
        availableWidth;
      setCompact(needsMenu);
      if (!needsMenu) setOpen(false);
    };

    const observer = new ResizeObserver(update);
    [row, brand, ...links].forEach((element) => observer.observe(element));
    update();
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const targets = sections
      .map(([id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const first = targets[0];
    const last = targets[targets.length - 1];
    const page = document.scrollingElement;
    const header = rowRef.current?.parentElement;
    if (!first || !last || !page || !header) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.max(
        parseFloat(getComputedStyle(first).scrollMarginTop) + 1,
        page.clientHeight / 4,
      );
      const atBottom =
        page.scrollTop + page.clientHeight >= page.scrollHeight - 1;
      let current = first;

      for (const section of targets) {
        if (section.getBoundingClientRect().top > readingLine) break;
        current = section;
      }

      setActiveSection(atBottom ? last.id : current.id);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(header);
    targets.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  const selectSection = (id: string) => {
    setActiveSection(id);
    setOpen(false);
  };

  return (
    <header
      className={styles.header}
      data-compact={compact}
      data-open={open}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <HomeLink />
      <div ref={rowRef} className={`${styles.container} ${styles.headerRow}`}>
        <a
          href="#introduce"
          ref={brandRef}
          className={styles.brand}
          onClick={() => selectSection("introduce")}
        >
          {brand ?? (
            <>
              <IconBrandApple size={24} aria-hidden="true" />
              <span>{t("iOS-разработчик")}</span>
            </>
          )}
        </a>
        <LanguageSelect className={styles.languageControl} compact={compact} />
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-label={open ? t("Закрыть меню") : t("Открыть меню")}
          aria-expanded={open}
          aria-controls={navigationId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <IconX size={22} aria-hidden="true" />
          ) : (
            <IconMenu2 size={22} aria-hidden="true" />
          )}
        </button>
        <div className={styles.panel}>
          <nav
            ref={menuRef}
            className={styles.navigation}
            id={navigationId}
            aria-label={t("Разделы резюме")}
          >
            {sections.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => selectSection(id)}
              >
                {t(label)}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

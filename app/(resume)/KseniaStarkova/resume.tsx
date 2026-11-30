"use client";

import { formatResumePeriod } from "i18n/period";
import { LanguageSelect, useResumeLocale, useTranslate } from "i18n/provider";

import { Image } from "@mantine/core";
import {
  IconArrowUpRight,
  IconBrandTelegram,
  IconMail,
  IconMenu2,
  IconPhone,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getPeriod } from "utils";
import { HomeLink } from "../homeLink";
import { FrontendProjects } from "./experience/frontendProjects";
import { FullstackProjects } from "./experience/fullstackProjects";
import { PlatformProject } from "./experience/platformProject";
import { Feedback } from "./feedback";
import { ProjectGrid } from "./projectGrid";
import { skills } from "./skillsData";
import styles from "./resume.module.css";

const sections = [
  { id: "about", label: "Обо мне" },
  { id: "experience", label: "Опыт" },
  { id: "skills", label: "Навыки" },
  { id: "education", label: "Образование" },
  { id: "feedback", label: "Рекомендации" },
  { id: "contacts", label: "Контакты" },
];

export function Resume() {
  const t = useTranslate();
  const locale = useResumeLocale();
  const experience = formatResumePeriod(locale, getPeriod("2020-07-06"));
  const age = formatResumePeriod(locale, getPeriod("1999-05-06"), true);
  const [activeSection, setActiveSection] = useState("");
  const [compactNavigation, setCompactNavigation] = useState(false);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const brand = brandRef.current;
    const navigation = navigationRef.current;
    if (!header || !brand || !navigation) return;

    const links = Array.from(navigation.querySelectorAll("a"));
    const updateNavigation = () => {
      const headerStyle = getComputedStyle(header);
      const startGutter = parseFloat(headerStyle.paddingInlineStart);
      const endGutter = parseFloat(headerStyle.paddingInlineEnd);
      const languageSpace = parseFloat(
        headerStyle.getPropertyValue("--language-space"),
      );
      const availableWidth =
        header.clientWidth - startGutter - Math.max(endGutter, languageSpace);
      const linkGap = parseFloat(getComputedStyle(navigation).columnGap);
      const requiredWidth =
        brand.offsetWidth +
        parseFloat(headerStyle.columnGap) +
        links.reduce((width, link) => width + link.offsetWidth, 0) +
        linkGap * (links.length - 1);
      const compact = requiredWidth > availableWidth;
      setCompactNavigation(compact);
      if (!compact) setNavigationOpen(false);
    };

    const observer = new ResizeObserver(updateNavigation);
    [header, brand, ...links].forEach((element) => observer.observe(element));
    updateNavigation();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className={styles.resume}>
      <a className={styles.skipLink} href="#main">
        {t("Перейти к содержанию")}
      </a>
      <header
        className={styles.header}
        ref={headerRef}
        data-compact={compactNavigation}
        data-open={navigationOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape" && navigationOpen) {
            setNavigationOpen(false);
            menuButtonRef.current?.focus();
          }
        }}
      >
        <HomeLink />
        <a
          className={styles.brand}
          ref={brandRef}
          href="#main"
          aria-label={t("Ксения Старкова — начало")}
          onClick={() => setNavigationOpen(false)}
        >
          {t("Ксения Старкова")}
          <span>{t("Frontend-разработчик")}</span>
        </a>
        <LanguageSelect
          className={styles.languageControl}
          compact={compactNavigation}
        />
        <button
          type="button"
          ref={menuButtonRef}
          className={styles.menuButton}
          aria-label={
            navigationOpen ? t("Закрыть меню резюме") : t("Открыть меню резюме")
          }
          aria-controls="resume-navigation"
          aria-expanded={navigationOpen}
          onClick={() => setNavigationOpen((open) => !open)}
        >
          {navigationOpen ? (
            <IconX size={22} aria-hidden="true" />
          ) : (
            <IconMenu2 size={22} aria-hidden="true" />
          )}
        </button>
        <div className={styles.navigationPanel}>
          <nav
            className={styles.navigation}
            ref={navigationRef}
            id="resume-navigation"
            aria-label={t("Разделы резюме")}
          >
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => {
                  setActiveSection(id);
                  setNavigationOpen(false);
                }}
              >
                {t(label)}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main">
        <section className={styles.hero} aria-labelledby="name">
          <div className={styles.heroLayout}>
            <div className={styles.portraitFrame}>
              <Image
                className={styles.portrait}
                src="/portraits/ksenia-studio.webp"
                alt={t("Ксения Старкова")}
              />
              <span className={styles.portraitCaption}>
                {t("Новосибирск, Россия")}
              </span>
            </div>
            <div className={styles.heroCopy}>
              <div className={styles.heroTitle}>
                <span className={styles.eyebrow}>React · TypeScript</span>
                <h1 id="name">
                  {t("Ксения")}
                  <br />
                  {t("Старкова")}
                </h1>
                <p>{t("Frontend-разработчик")}</p>
              </div>
              <div className={styles.heroSummary}>
                <p>
                  {t(
                    "Разрабатываю удобные веб-интерфейсы на React и TypeScript. Помогаю воплощать идеи в работающие цифровые продукты.",
                  )}
                </p>
                <div className={styles.heroLinks}>
                  <a href="mailto:starkova_k.s@mail.ru">
                    <IconMail size={18} />
                    Email
                  </a>
                  <a
                    href="https://t.me/StarkovaKsenya"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconBrandTelegram size={18} />
                    Telegram
                  </a>
                  <a href="tel:89133808958">
                    <IconPhone size={18} />
                    {t("Телефон")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="about"
          className={styles.about}
          aria-labelledby="about-title"
        >
          <div className={styles.aboutIntro}>
            <span className={styles.sectionLabel}>{t("ЗНАКОМСТВО")}</span>
            <h2 id="about-title">{t("Обо мне")}</h2>
            <p>
              {t(
                "Frontend-разработчик в ООО «Интабия» с июля 2020 года. Основной стек — React и TypeScript; также есть опыт fullstack-разработки.",
              )}
            </p>
          </div>
          <div className={styles.aboutDetails}>
            <dl>
              <div>
                <dt>{t("Дата рождения")}</dt>
                <dd>
                  {t("06 мая 1999") + " ("}
                  {age})
                </dd>
              </div>
              <div>
                <dt>{t("Гражданство")}</dt>
                <dd>{t("Российская Федерация")}</dd>
              </div>
              <div>
                <dt>{t("Проживание")}</dt>
                <dd>{t("Новосибирск, Россия")}</dd>
              </div>
            </dl>
            <dl>
              <div>
                <dt>{t("Занятость")}</dt>
                <dd>{t("Полная")}</dd>
              </div>
              <div>
                <dt>{t("Формат работы")}</dt>
                <dd>{t("Удалённая работа")}</dd>
              </div>
            </dl>
          </div>
        </section>
        <div className={styles.content}>
          <section
            id="experience"
            className={styles.section}
            aria-labelledby="experience-title"
          >
            <SectionHeading
              title={t("Опыт и проекты")}
              id="experience-title"
              note={t("Коммерческая разработка")}
            />
            <div className={styles.company}>
              <div className={styles.companyInfo}>
                <h3>
                  <a
                    href="https://intabia.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("ООО «Интабия»") + " "}
                    <IconArrowUpRight size={17} />
                  </a>
                </h3>
                <p>{t("Frontend-разработчик · Новосибирск")}</p>
              </div>
              <div className={styles.companyPeriod}>
                <span>{t("07.2020 — настоящее время")}</span>
                <strong>{experience}</strong>
              </div>
            </div>
            <ProjectGrid>
              <FrontendProjects />
              <FullstackProjects />
              <div>
                <PlatformProject />
              </div>
            </ProjectGrid>
          </section>
          <section
            id="skills"
            className={styles.section}
            aria-labelledby="skills-title"
          >
            <SectionHeading
              title={t("Навыки")}
              id="skills-title"
              note={t("Инструменты и практика")}
            />
            <div className={styles.skillsGrid}>
              {skills.map((group) => (
                <article key={group.name} className={styles.skill}>
                  <h3>{t(group.name)}</h3>
                  <ul className={styles.tags}>
                    {group.items.map((item) => (
                      <li key={item}>{t(item)}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
          <section
            id="education"
            className={styles.section}
            aria-labelledby="education-title"
          >
            <SectionHeading title={t("Образование")} id="education-title" />
            <div className={styles.education}>
              <article>
                <div className={styles.educationPeriod}>
                  2017<span>2021</span>
                </div>
                <div>
                  <h3>{t("Новосибирский государственный университет")}</h3>
                  <p className={styles.degree}>{t("Бизнес-информатика")}</p>
                  <p>{t("Экономический факультет · Новосибирск")}</p>
                  <span className={styles.educationLevel}>
                    {t("Высшее образование · Бакалавриат")}
                  </span>
                </div>
              </article>
              <article>
                <div className={styles.educationPeriod}>
                  2006<span>2017</span>
                </div>
                <div>
                  <h3>{t("МБОУ Гимназия 21")}</h3>
                  <p className={styles.degree}>
                    {t("Среднее полное образование · 11 классов")}
                  </p>
                  <p>{t("Кемерово")}</p>
                </div>
              </article>
            </div>
          </section>
          <section
            id="feedback"
            className={styles.section}
            aria-labelledby="feedback-title"
          >
            <SectionHeading
              title={t("Рекомендации")}
              id="feedback-title"
              note={t("Отзывы коллег")}
            />
            <Feedback />
          </section>
        </div>
        <section
          id="contacts"
          className={styles.contacts}
          aria-labelledby="contacts-title"
        >
          <div>
            <span className={styles.sectionLabel}>{t("НА СВЯЗИ")}</span>
            <h2 id="contacts-title">{t("Контакты")}</h2>
            <p>{t("Для обсуждения проектов и сотрудничества")}</p>
          </div>
          <div className={styles.contactLinks}>
            <a href="mailto:starkova_k.s@mail.ru">
              <IconMail size={19} />
              <span>starkova_k.s@mail.ru</span>
              <IconArrowUpRight size={16} />
            </a>
            <a
              href="https://t.me/StarkovaKsenya"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconBrandTelegram size={19} />
              <span>@StarkovaKsenya</span>
              <IconArrowUpRight size={16} />
            </a>
            <a href="tel:89133808958">
              <IconPhone size={19} />
              <span>+7-913-380-89-58</span>
              <IconArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>{t("Ксения Старкова · Frontend-разработчик")}</span>
        <a href="#main">{t("Наверх ↑")}</a>
      </footer>
    </div>
  );
}
function SectionHeading({
  title,
  id,
  note,
}: {
  title: string;
  id: string;
  note?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <h2 id={id}>{title}</h2>
      {note && <p>{note}</p>}
      <span aria-hidden="true" />
    </div>
  );
}

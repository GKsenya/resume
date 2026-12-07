import { IconChevronDown } from "@tabler/icons-react";
import type { Locale } from "i18n/locales";
import { getTranslator } from "i18n/messages";
import { CompanyCard } from "../GregorStarkov2/company";
import { Contacts } from "../GregorStarkov2/contacts";
import { EducationItem } from "../GregorStarkov2/educationCard";
import { FeedbackCard } from "../GregorStarkov2/feedback";
import { Navigation } from "../GregorStarkov2/navigation";
import sharedStyles from "../GregorStarkov2/resume.module.css";
import { SkillGrid } from "../GregorStarkov2/skillGrid";
import { ProfileFacts } from "../profileFacts";
import { ProfileHeader } from "../profileHeader";
import { ProjectTechnologies } from "../projectTechnologies";
import {
  alexeyName,
  alexeyPdf,
  alexeyPortrait,
  alexeyRole,
  alexeyStack,
} from "./profile";
import { getAlexeyDetails } from "./profileDetails";
import {
  contacts,
  earlierJobs,
  education,
  projects,
  recommendation,
  skillGroups,
} from "./resumeData";
import styles from "./resume.module.css";

const sections = [
  ["experience", "Опыт работы"],
  ["skills", "Навыки"],
  ["experience-before-IT", "Опыт до IT"],
  ["education", "Образование"],
  ["feedback", "Рекомендация"],
  ["contacts", "Контакты"],
] as const;

export function Resume({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  const role = t(alexeyRole);
  const { currentJob, facts } = getAlexeyDetails(locale);
  const name =
    locale === "ru" ? "Старков Алексей Александрович" : t(alexeyName);
  const feedback = recommendation[locale];

  return (
    <div className={styles.resume}>
      <a href="#main" className={styles.skipLink}>
        {t("Перейти к содержанию")}
      </a>
      <Navigation
        sections={sections}
        navigationId="alexey-portfolio-navigation"
        brand={role}
      />

      <main id="main" tabIndex={-1}>
        <div className={styles.layout}>
          <section
            className={styles.profile}
            id="introduce"
            aria-labelledby="name"
          >
            <ProfileHeader
              name={name}
              role={role}
              stack={alexeyStack}
              portrait={{
                src: alexeyPortrait.src,
                initials: alexeyPortrait.initials[locale],
              }}
              pdfHref={alexeyPdf[locale]}
              contacts={contacts}
            />
          </section>

          <ProfileFacts className={styles.facts} groups={facts} />

          <div className={styles.content}>
            <section id="experience" aria-labelledby="experience-title">
              <h2 id="experience-title">{t("Опыт работы")}</h2>
              <CompanyCard {...currentJob} />
              <div className={styles.projects}>
                {projects.map((project) => (
                  <article key={project.name.en} className={styles.project}>
                    <p className={styles.caption}>
                      {project.completed
                        ? t("Проект под NDA · завершён")
                        : t("Проект под NDA")}
                    </p>
                    <h4>{project.name[locale]}</h4>
                    <p>{project.goal[locale]}</p>
                    <ProjectTechnologies
                      className={styles.projectMeta}
                      groups={[
                        {
                          label: t("Архитектура"),
                          items: [t(project.architecture)],
                        },
                        {
                          label: t("Стек"),
                          items: project.technologies.map((item) => t(item)),
                        },
                        {
                          label: t("Инструменты ИИ"),
                          items: project.aiTools ?? [],
                        },
                      ]}
                    />
                    <details className={styles.details}>
                      <summary>
                        {t("Подробнее")}
                        <span className={styles.srOnly}>
                          {" "}
                          {t("о проекте")} {project.name[locale]}
                        </span>
                        <IconChevronDown size={19} aria-hidden="true" />
                      </summary>
                      <ul>
                        {project.details[locale].map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </details>
                  </article>
                ))}
              </div>
            </section>

            <section
              className={`${styles.sectionBand} ${styles.skills}`}
              id="skills"
              aria-labelledby="skills-title"
            >
              <h2 id="skills-title">{t("Навыки")}</h2>
              <SkillGrid
                groups={skillGroups.map(({ label, icon, items }) => ({
                  name: t(label),
                  icon,
                  items: items.map((item) => t(item)),
                }))}
              />
            </section>

            <section id="experience-before-IT" aria-labelledby="earlier-title">
              <h2 id="earlier-title">{t("Опыт работы до IT")}</h2>
              <ol className={styles.entries} role="list">
                {earlierJobs.map((job) => (
                  <li key={job.company.en}>
                    <p className={styles.date}>{job.period}</p>
                    <div>
                      <h3>{job.company[locale]}</h3>
                      <p className={styles.entryRole}>{t(job.role)}</p>
                      <p>{job.description[locale]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section
              className={`${styles.sectionBand} ${styles.education}`}
              id="education"
              aria-labelledby="education-title"
            >
              <h2 id="education-title">{t("Образование")}</h2>
              <ol className={sharedStyles.education} role="list">
                {education[locale].map((item) => (
                  <EducationItem key={item.institution} {...item} />
                ))}
              </ol>
            </section>

            <section id="feedback" aria-labelledby="feedback-title">
              <h2 id="feedback-title">{t("Рекомендация")}</h2>
              <FeedbackCard
                name={feedback.author}
                position="Tech Lead"
                initials={feedback.initials}
                text={[feedback.text]}
              />
            </section>
          </div>
        </div>
        <Contacts items={contacts} />
      </main>
    </div>
  );
}

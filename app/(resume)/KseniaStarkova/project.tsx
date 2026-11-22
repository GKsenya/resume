import { IconArrowUpRight, IconChevronDown } from "@tabler/icons-react";
import { ReactNode } from "react";
import styles from "./resume.module.css";

type ProjectProps = {
  name: string;
  subtitle: string;
  link?: string;
  goal: string;
  technologies: string[];
  description: ReactNode;
  additionalInfo?: ReactNode;
};

export function Project({
  name,
  subtitle,
  link,
  goal,
  technologies,
  description,
  additionalInfo,
}: ProjectProps) {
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
                aria-label={`Открыть сайт ${name}`}
              >
                <IconArrowUpRight size={22} />
              </a>
            )}
          </div>
          <h3>{name}</h3>
          <p className={styles.projectGoal}>{goal}</p>
          <p className={styles.role}>
            {name === "Сервис учёта рабочего времени сотрудников"
              ? "Fullstack-разработка"
              : "Frontend-разработка"}
          </p>
          <ul className={styles.tags} aria-label="Технологии">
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
          Подробнее <span className={styles.srOnly}>о проекте {name}</span>
          <IconChevronDown size={18} />
        </summary>
        <div className={styles.projectDescription}>{description}</div>
      </details>
    </article>
  );
}

export function ReadMoreLink({
  url,
  label = "Кейс проекта",
}: {
  url: string;
  label?: string;
}) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {label} <IconArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

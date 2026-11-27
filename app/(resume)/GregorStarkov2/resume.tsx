import type { Locale } from "i18n/locales";
import { getTranslator } from "i18n/messages";
import { Certificates } from "./certificates";
import { Contacts } from "./contacts";
import { Education } from "./education";
import { Experience } from "./experience";
import { ExperienceBeforeIT } from "./experienceBeforeIT";
import { Feedback } from "./feedback";
import { Introduce } from "./introduce";
import { Navigation } from "./navigation";
import { Skills } from "./skills";
import styles from "./resume.module.css";

export function Resume({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  return (
    <div className={styles.resume}>
      <a href="#main" className={styles.skip}>
        {t("Перейти к содержанию")}
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Introduce />
        <Experience />
        <Skills />
        <ExperienceBeforeIT />
        <Education />
        <Certificates />
        <Feedback />
        <Contacts />
      </main>
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerLayout}`}>
          <span>
            {t("Георгий Старков")} · {t("iOS-разработчик")}
          </span>
          <a href="#introduce">{t("Наверх ↑")}</a>
        </div>
      </footer>
    </div>
  );
}

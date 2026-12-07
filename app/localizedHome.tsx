import { localizedPath, type Locale } from "i18n/locales";
import { getTranslator } from "i18n/messages";
import { LanguageSelect } from "i18n/provider";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import {
  alexeyName,
  alexeyPath,
  alexeyPortrait,
  alexeyRole,
  alexeyStack,
} from "./(resume)/AlexeyStarkov/profile";
import styles from "./home.module.css";

type Profile = {
  name: string;
  role: string;
  stack?: string;
  href: `/${string}`;
  photo?: string;
  initials?: Record<Locale, string>;
  status?: string;
  statusTone?: string;
};

const activeSearch = {
  status: "В активном поиске работы",
  statusTone: styles.searching,
};

const profiles: Profile[] = [
  {
    name: alexeyName,
    role: alexeyRole,
    stack: alexeyStack,
    ...activeSearch,
    photo: alexeyPortrait.src,
    initials: alexeyPortrait.initials,
    href: alexeyPath,
  },
  {
    name: "Георгий Старков",
    role: "iOS-разработчик",
    ...activeSearch,
    photo: "/portraits/georgiy-studio.webp",
    href: "/GregorStarkov/",
  },
  {
    name: "Ксения Старкова",
    role: "Frontend-разработчик",
    stack: "React",
    status: "Рассматриваю предложения",
    statusTone: styles.considering,
    photo: "/portraits/ksenia-studio.webp",
    href: "/KseniaStarkova/",
  },
];

export function Home({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  return (
    <main className={styles.page}>
      <div className={styles.languageSwitch}>
        <LanguageSelect />
      </div>
      <div className={styles.layout}>
        <header className={styles.header}>
          <h1>{t("Резюме разработчиков")}</h1>
        </header>
        <ul className={styles.profiles}>
          {profiles.map((profile) => (
            <li key={profile.href}>
              <Link
                className={styles.profile}
                href={localizedPath(locale, profile.href)}
              >
                <div
                  className={
                    profile.photo
                      ? styles.portrait
                      : `${styles.portrait} ${styles.portraitPlaceholder}`
                  }
                >
                  {profile.photo ? (
                    /* eslint-disable-next-line @next/next/no-img-element -- Local assets served by the static export. */
                    <img src={profile.photo} alt="" />
                  ) : (
                    <span aria-hidden="true">{profile.initials?.[locale]}</span>
                  )}
                </div>
                <div className={styles.info}>
                  <h2>{t(profile.name)}</h2>
                  <p>
                    {t(profile.role)}
                    {profile.stack && (
                      <>
                        <br />
                        <span className={styles.stack}>{profile.stack}</span>
                      </>
                    )}
                  </p>
                  {profile.status && (
                    <span className={`${styles.status} ${profile.statusTone}`}>
                      {t(profile.status)}
                    </span>
                  )}
                </div>
                <span className={styles.action}>
                  <span>{t("Резюме")}</span>
                  <IconArrowUpRight size={20} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

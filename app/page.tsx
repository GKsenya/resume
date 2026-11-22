import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Резюме · Ксения и Георгий Старковы",
};

const profiles = [
  {
    name: "Георгий Старков",
    role: "iOS-разработчик",
    status: "В активном поиске работы",
    statusTone: styles.searching,
    photo: "/GregorStarkov/GregorStarkovSmall.jpeg",
    href: "/GregorStarkov/",
  },
  {
    name: "Ксения Старкова",
    role: "Frontend-разработчик · React",
    status: "Рассматриваю предложения",
    statusTone: styles.considering,
    photo: "/KseniaStarkova/KseniaStarkovaSmall.jpeg",
    href: "/KseniaStarkova/",
  },
];

export default function Home() {
  return (
    <main className={styles.page} lang="ru">
      <div className={styles.layout}>
        <header className={styles.header}>
          <h1>Резюме разработчиков</h1>
        </header>
        <ul className={styles.profiles}>
          {profiles.map((profile) => (
            <li key={profile.href}>
              <Link className={styles.profile} href={profile.href}>
                <div className={styles.portrait}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- Local assets served by the static export. */}
                  <img src={profile.photo} alt="" />
                </div>
                <div className={styles.info}>
                  <h2>{profile.name}</h2>
                  <p>{profile.role}</p>
                  <span className={`${styles.status} ${profile.statusTone}`}>
                    {profile.status}
                  </span>
                </div>
                <span className={styles.action}>
                  <span>Резюме</span>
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

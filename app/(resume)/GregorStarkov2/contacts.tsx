"use client";

import {
  IconArrowUpRight,
  IconBrandGitlab,
  IconBrandTelegram,
  IconMail,
  IconPhone,
} from "@tabler/icons-react";
import { useTranslate } from "i18n/provider";
import styles from "./resume.module.css";

const contacts = [
  {
    label: "Телефон",
    value: "+7-914-873-93-32",
    href: "tel:89148739332",
    Icon: IconPhone,
  },
  {
    label: "Telegram",
    value: "@StarkovGeorgiy",
    href: "https://t.me/StarkovGeorgiy",
    Icon: IconBrandTelegram,
  },
  {
    label: "Email",
    value: "stgregor1@icloud.com",
    href: "mailto:stgregor1@icloud.com",
    Icon: IconMail,
  },
  {
    label: "GitLab",
    value: "starkov-georgiy",
    href: "https://gitlab.com/starkov-georgiy",
    Icon: IconBrandGitlab,
  },
];

export function ContactLinks({
  variant = "hero",
}: {
  variant?: "hero" | "section";
}) {
  const t = useTranslate();
  const isSection = variant === "section";

  return (
    <ul className={isSection ? styles.contactList : styles.contacts}>
      {contacts.map(({ label, value, href, Icon }) => {
        const external = href.startsWith("https:");
        const translatedLabel = t(label);

        return (
          <li key={label}>
            <a
              href={href}
              aria-label={
                isSection ? `${translatedLabel}: ${value}` : undefined
              }
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{isSection ? value : translatedLabel}</span>
              {isSection && <IconArrowUpRight size={17} aria-hidden="true" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Contacts() {
  const t = useTranslate();

  return (
    <section
      className={`${styles.section} ${styles.contactSection}`}
      id="contacts"
      aria-labelledby="contacts-title"
      tabIndex={-1}
    >
      <div className={`${styles.container} ${styles.contactLayout}`}>
        <div>
          <h2 id="contacts-title">{t("Контакты")}</h2>
          <p>{t("Для обсуждения проектов и сотрудничества")}</p>
        </div>
        <ContactLinks variant="section" />
      </div>
    </section>
  );
}

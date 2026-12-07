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

const contactIcons = {
  phone: IconPhone,
  telegram: IconBrandTelegram,
  email: IconMail,
  gitlab: IconBrandGitlab,
};

export type Contact = {
  label: string;
  value: string;
  href: string;
  icon: keyof typeof contactIcons;
};

export function ContactIcon({ icon }: { icon: Contact["icon"] }) {
  const Icon = contactIcons[icon];
  return <Icon size={18} aria-hidden="true" />;
}

const contacts: readonly Contact[] = [
  {
    label: "Телефон",
    value: "+7-914-873-93-32",
    href: "tel:+79148739332",
    icon: "phone",
  },
  {
    label: "Telegram",
    value: "@StarkovGeorgiy",
    href: "https://t.me/StarkovGeorgiy",
    icon: "telegram",
  },
  {
    label: "Email",
    value: "stgregor1@icloud.com",
    href: "mailto:stgregor1@icloud.com",
    icon: "email",
  },
  {
    label: "GitLab",
    value: "starkov-georgiy",
    href: "https://gitlab.com/starkov-georgiy",
    icon: "gitlab",
  },
];

export function ContactLinks({
  variant = "hero",
  items = contacts,
}: {
  variant?: "hero" | "section";
  items?: readonly Contact[];
}) {
  const t = useTranslate();
  const isSection = variant === "section";

  return (
    <ul className={isSection ? styles.contactList : styles.contacts}>
      {items.map(({ label, value, href, icon }) => {
        const external = href.startsWith("https:");
        const translatedLabel = t(label);

        return (
          <li key={href}>
            <a
              href={href}
              aria-label={`${translatedLabel}: ${value}`}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <ContactIcon icon={icon} />
              <span>{value}</span>
              {isSection && <IconArrowUpRight size={17} aria-hidden="true" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Contacts({ items }: { items?: readonly Contact[] } = {}) {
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
        <ContactLinks variant="section" items={items} />
      </div>
    </section>
  );
}

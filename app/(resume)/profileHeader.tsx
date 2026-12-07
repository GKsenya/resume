"use client";

import { Image } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import { useTranslate } from "i18n/provider";
import { ContactCard, type Contact } from "./GregorStarkov2/contacts";
import styles from "./profileHeader.module.css";

export function ProfileHeader({
  name,
  role,
  stack,
  portrait,
  pdfHref,
  contacts,
  externalContactsInNewTab,
}: {
  name: string;
  role: string;
  stack?: string;
  portrait: {
    src?: string;
    alt?: string;
    initials?: string;
    width?: number;
    height?: number;
  };
  pdfHref: string;
  contacts?: readonly Contact[];
  externalContactsInNewTab?: boolean;
}) {
  const t = useTranslate();

  return (
    <div className={styles.profile}>
      <div className={styles.hero}>
        <div className={styles.portrait}>
          {portrait.src ? (
            <Image
              src={portrait.src}
              alt={portrait.alt ?? name}
              width={portrait.width}
              height={portrait.height}
            />
          ) : (
            <span aria-hidden="true">{portrait.initials}</span>
          )}
        </div>
        <div>
          <h1 id="name">{name}</h1>
          <p className={styles.role}>
            {role}
            {stack && (
              <>
                <br />
                {stack}
              </>
            )}
          </p>
          <a
            className={styles.download}
            href={pdfHref}
            title={t("Скачать резюме (PDF)")}
            download
          >
            <IconDownload size={18} aria-hidden="true" />
            {t("Скачать PDF")}
          </a>
        </div>
      </div>
      <ContactCard
        items={contacts}
        openExternalInNewTab={externalContactsInNewTab}
      />
    </div>
  );
}

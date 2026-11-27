"use client";

import { useTranslate } from "i18n/provider";
import { Gallery } from "./gallery";
import { ResumeSection } from "./section";

type CertType = {
  name: string;
  year: number;
  source: string;
};

const certs: Record<string, CertType> = {
  "/GregorStarkov/cert-1.jpg": {
    name: "Основы языка Swift",
    year: 2019,
    source: "GeekBrains",
  },
  "/GregorStarkov/cert-2.jpg": {
    name: "Введение в iOS разработку на Swift",
    year: 2020,
    source: "GeekBrains",
  },
  "/GregorStarkov/cert-3.jpg": {
    name: "Ускорение iOS-приложений",
    year: 2020,
    source: "GeekBrains",
  },
  "/GregorStarkov/cert-4.jpg": {
    name: "Kotlin Multiplatform Masterclass - KMP, KMM - Android, iOS",
    year: 2025,
    source: "Udemy",
  },
  "/GregorStarkov/cert-5.jpg": {
    name: "The Complete SQL Bootcamp: Go from Zero to Hero",
    year: 2025,
    source: "Udemy",
  },
  "/GregorStarkov/cert-6.jpg": {
    name: "Reactive Programming in iOS Using Combine Framework",
    year: 2025,
    source: "Udemy",
  },
};

export const Certificates = () => {
  const t = useTranslate();
  return (
    <ResumeSection id="certificates" title={t("Сертификаты")}>
      <Gallery
        label={t("Сертификаты")}
        items={Object.entries(certs).map(([src, cert]) => ({
          src,
          caption: t(cert.name),
          detail: `${cert.source} · ${cert.year}`,
        }))}
      />
    </ResumeSection>
  );
};

"use client";

import { useTranslate } from "i18n/provider";

import { Image } from "@mantine/core";
import styles from "./resume.module.css";
import { ResumeSection } from "./section";

export const Feedback = () => {
  const t = useTranslate();
  return (
    <ResumeSection id="feedback" title={t("Рекомендации")}>
      <div>
        <FeedbackCard
          name={t("Денисов Максим")}
          position={t('Директор департамента разработки OOO&nbsp;"Интабия"')}
          text={[
            t(
              "Старков Георгий хорошо разбирается в iOS-стеке, использует современные технологии и архитектурные подходы. Демонстрирует высокий уровень ответственности, инициативность и умение работать в команде.",
            ),
            t(
              "Всегда находит эффективные решения для сложных задач, учитывая как технические, так и бизнес-требования. Всегда в поиске лучших решений и не боится предлагать новые идеи.",
            ),
            t("Надежный и ответственный специалист."),
          ]}
          photoUrl="/GregorStarkov/MaksimDenisov.jpeg"
        />
        <FeedbackCard
          name={t("Поседаева Карина")}
          position={t('HR менеджер OOO&nbsp;"Интабия" (2020-2024)')}
          text={[
            t(
              "С первых дней работы в компании Старков Георгий проявил себя как ответственный и надежный специалист. Быстро подключился к решению боевых задач и адаптировался к внутренним процессам работы.",
            ),
            t(
              "За время работы стал неотъемлемой частью команды. Всегда готов поддержать коллег, помочь в решении рабочих вопросов и внести позитив в атмосферу офиса.",
            ),
            t(
              "Ориентирован на достижение общих целей команды. Участвовал в онбординге и обучении коллег.",
            ),
          ]}
          photoUrl="/GregorStarkov/KarinaPosedaeva.jpeg"
        />
        <FeedbackCard
          name={t("Киль Артём")}
          initials={t("КА")}
          position={t('Android-разработчик в ООО "Маяк"')}
          text={[
            t("Переписывали приложение с xamarin на нативные платформы."),
            t(
              "Во время разработки предлагал идеи, которые по итогу были приняты бизнесом и реализованы в продакшн версии приложения.",
            ),
            t(
              "Охотно делился знаниями по решению тех или иных задач, с которыми сталкивался. Также в обсуждениях про планы на будущее по направлению мобильной разработки принимал активное участие.",
            ),
          ]}
        />
      </div>
    </ResumeSection>
  );
};

export function FeedbackCard({
  name,
  position,
  text,
  photoUrl,
  initials,
}: {
  name: string;
  position: string;
  text: string[];
  photoUrl?: string;
  initials?: string;
}) {
  return (
    <figure className={styles.recommendation}>
      <figcaption className={styles.author}>
        {photoUrl ? (
          <Image src={photoUrl} alt="" loading="lazy" />
        ) : (
          initials && (
            <span className={styles.authorInitials} aria-hidden="true">
              {initials}
            </span>
          )
        )}
        <div>
          <strong>{name}</strong>
          <p>{position.replaceAll("&nbsp;", "\u00a0")}</p>
        </div>
      </figcaption>
      <blockquote>
        {text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </blockquote>
    </figure>
  );
}

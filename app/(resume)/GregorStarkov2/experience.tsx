"use client";

import { formatResumePeriod } from "i18n/period";
import { useResumeLocale, useTranslate } from "i18n/provider";

import { ActionIcon, Group, List, ListItem, Stack, Text } from "@mantine/core";
import { IconExternalLink } from "@tabler/icons-react";
import { ResumeSection } from "./section";
import { CompanyCard } from "./company";
import { Project } from "./project";
import { ProjectGrid } from "./projectGrid";
import { getPeriod } from "utils";

import styles from "./resume.module.css";

export const Experience = () => {
  const t = useTranslate();
  const locale = useResumeLocale();
  return (
    <ResumeSection id="experience" title={t("Опыт работы")}>
      <div className={styles.jobs}>
        <article className={styles.job}>
          <CompanyCard
            fromTo="02/2021 - 03/2025"
            period={formatResumePeriod(
              locale,
              getPeriod("2021-02-24", "2025-03-31"),
            )}
            name={t('ООО "Интабия"')}
            position={t("iOS разработчик")}
            city={t("Новосибирск")}
            link="https://intabia.ru"
          />
          <ProjectGrid>
            <Project
              name="SimonsVoss"
              link="https://www.simons-voss.com/en"
              subtitle={t(
                "Немецкий производитель беспроводных замковых систем",
              )}
              goal={t(
                "Заменить использование физических ключей на управление замками со смартфона.",
              )}
              architecture="MVVM"
              technologies={{
                languages: [
                  "Swift",
                  "Objective-C",
                  "Kotlin Multiplatform",
                  "C",
                  "C++",
                ],
                uiLibraries: ["Storyboard", "XIB"],
                frameworks: [
                  "CryptoSwift",
                  "CommonCtypto",
                  "Realm",
                  "Alamofire",
                  "Swinject",
                ],
              }}
              additionalInfo={
                <Group gap={4}>
                  <Text fw={600}>
                    {t("Читать о проекте в кейсах компании")}
                  </Text>
                  <ActionIcon
                    variant="transparent"
                    component="a"
                    aria-label={t("Читать о проекте в кейсах компании")}
                    href="https://intabia.ru/cases/simons-voss-transponder"
                    rel="noopener noreferrer"
                    color="deepBlue.5"
                    mt="auto"
                    target="_blank"
                  >
                    <IconExternalLink />
                  </ActionIcon>
                </Group>
              }
              description={
                <Stack gap="xs">
                  <Text fw={300}>
                    {t(
                      "Разрабатывал мобильное приложение в команде из 5 человек: 2 iOS-разработчика, Android-разработчик, аналитик, тимлид.",
                    )}
                  </Text>
                  <Text>{t("Основные задачи:")}</Text>
                  <List>
                    <ListItem>
                      {t(
                        "Отвечал за верстку пользовательского интерфейса (Storyboard, XIB)",
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "Настраивал взаимодействие между C/C++, Objective-C и Swift",
                      )}
                    </ListItem>
                  </List>

                  <Text>{t("Работа с BLE и интеграция библиотек:")}</Text>
                  <List>
                    <ListItem>
                      {t(
                        "В проекте использовались библиотеки для связи умных замков со смартфоном по протоколу BLE, разработанные командой из Германии на C/C++",
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "Реализовал Bridge на Objective-C для интеграции этих библиотек и обеспечения их взаимодействия с кодом на Swift",
                      )}
                    </ListItem>
                  </List>

                  <Text>{t("Безопасность и авторизация:")}</Text>
                  <List>
                    <ListItem>
                      {t("Настроил авторизацию пользователей через OAuth2")}
                    </ListItem>
                    <ListItem>
                      {t(
                        "Обеспечил безопасность приложения, используя библиотеку CryptoSwift, затем выполнил миграцию на нативную CommonCrypto",
                      )}
                    </ListItem>
                  </List>

                  <Text>{t("Работа с KMM и SDK:")}</Text>
                  <List>
                    <ListItem>
                      {t(
                        "Исправлял ошибки, связанные с работой Ktor KMM plugin (бета-версия) при выполнении сетевых запросов",
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "Настроил взаимодействие интерфейсов Shared-модуля KMM с iOS-компонентами UI в рамках разработки SDK. SDK позволял компаниям, имеющим собственные приложения для администрирования бизнеса (офисы, гостиницы, медицинские учреждения и т. д.), управлять умными системами открытия дверей",
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "Например, гостиница могла интегрировать SDK в свое приложение, чтобы предоставить персоналу клининга доступ к замкам для уборки номеров после гостей",
                      )}
                    </ListItem>
                  </List>

                  <Text>{t("Завершение проекта:")}</Text>
                  <List>
                    <ListItem>
                      {t(
                        "Разработка была остановлена в феврале 2022 года по инициативе заказчика в связи с политической ситуацией",
                      )}
                    </ListItem>
                  </List>
                </Stack>
              }
            />

            <Project
              name={t("Госуслуги")}
              subtitle={t("Сервис предоставления государственных услуг РФ")}
              link="https://apps.apple.com/ru/app/%D0%B3%D0%BE%D1%81%D1%83%D1%81%D0%BB%D1%83%D0%B3%D0%B8-%D1%8F%D0%BA%D1%83%D1%82%D0%B8%D0%B8/id1536067698?l=en-GB"
              goal={t(
                "Разработать приложение с нуля для предоставления государственных услуг гражданам РФ\n                для конкретного региона.",
              )}
              architecture="VIPER"
              technologies={{
                languages: ["Swift", "Kotlin Multiplatform"],
                uiLibraries: ["Storyboard", "XIB"],
                frameworks: [
                  "SVProgressHUD",
                  "SwiftyMenu",
                  "Firebase Messaging",
                  "R.swift",
                ],
              }}
              description={
                <Stack gap="xs">
                  <Text fw={300}>
                    {t(
                      "Принимал участие в разработке приложения в составе команды заказчика из 7 человек: iOS-разработчик, Android-разработчик, аналитик, Product manager, тестировщик, 2 backend-разработчика.",
                    )}
                  </Text>
                  <Text>{t("Основные задачи:")}</Text>
                  <List>
                    <ListItem>{t("Верстка UI")}</ListItem>
                    <ListItem>{t("Выпуск обновлений в App Store")}</ListItem>
                    <ListItem>
                      {t(
                        "Настройка интеграции shared-модуля на Kotlin Multiplatform",
                      )}
                    </ListItem>
                  </List>
                  <Text fw={300}>
                    {t(
                      "Состоялся релиз для приложения республики Саха (Якутия).",
                    )}
                  </Text>
                </Stack>
              }
            />

            <Project
              name={t("НовосибирскЭнергоСбыт")}
              link="https://www.nskes.ru/"
              subtitle={t("Оператор коммунальных услуг")}
              goal={t(
                "Внести изменения в функционал оплаты услуг с использованием эквайринга банка ГПБ.\n              Разработать функционал отображения рейтинга платежеспособности клиента.",
              )}
              architecture="MVC"
              technologies={{
                languages: ["Swift"],
                uiLibraries: ["Storyboard", "XIB"],
                frameworks: [
                  "Alamofire",
                  "PhoneNumberKit",
                  "SwiftyMenu",
                  "Firebase Messaging",
                  "FBSDKCoreKit",
                  "YandexMobileMetrica",
                ],
              }}
              description={
                <Stack gap="xs">
                  <Text fw={300}>
                    {t(
                      "Работая в составе команды заказчика, вносил изменения в функционал эквайринга банка ГПБ для регионов Челябинска и Кемерово.",
                    )}
                  </Text>
                  <Text fw={300}>
                    {t(
                      "Разработал и реализовал функционал отображения рейтинга платежеспособности клиента в соответствии с дизайн-макетами из Figma. Выпустил обновление в App Store.",
                    )}
                  </Text>
                  <Text fw={300}>
                    {t("Прошел полный цикл разработки, включая:")}
                  </Text>
                  <List>
                    <ListItem>{t("создание аналитической записки")}</ListItem>
                    <ListItem>
                      {t("согласование на архитектурном комитете")}
                    </ListItem>
                    <ListItem>{t("разработку и код-ревью (MR)")}</ListItem>
                    <ListItem>
                      {t("регрессионное тестирование перед релизом")}
                    </ListItem>
                    <ListItem>
                      {t(
                        "согласование выпуска и одобрение обновления в App Store",
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "финальное регрессионное тестирование релизной сборки",
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "подготовку документации с описанием всех внесенных изменений",
                      )}
                    </ListItem>
                  </List>
                </Stack>
              }
            />

            <Project
              name="BPC"
              link="https://www.bpcbt.com/about-us"
              subtitle={t("Платежный шлюз")}
              goal={t(
                "Провести тестирование SDK 3DS в среде FIME EMVCo и получить сертификат соответствия\n              требованиям безопасности для версий 2.1 и 2.2.",
              )}
              architecture="MVC"
              technologies={{
                languages: ["Swift"],
                uiLibraries: ["Storyboard", "XIB"],
                frameworks: ["URLSession"],
              }}
              description={
                <Stack gap="xs">
                  <Text fw={300}>
                    {t(
                      "Было успешно проведено свыше 600 тестов в соответствии со стандартами FIME EMVCo Visa & Mastercard, включая:",
                    )}
                  </Text>
                  <List>
                    <ListItem>
                      {t("проверку потока сообщений (message flow)")}
                    </ListItem>
                    <ListItem>
                      {t(
                        "тестирование графического интерфейса (GUI: native, HTML)",
                      )}
                    </ListItem>
                    <ListItem>{t("оценку безопасности (Security)")}</ListItem>
                    <ListItem>
                      {t("тестирование производительности (Performance)")}
                    </ListItem>
                    <ListItem>
                      {t("проверку содержания сообщений (message content)")}
                    </ListItem>
                    <ListItem>
                      {t("обработку ошибок сообщений (message error)")}
                    </ListItem>
                    <ListItem>
                      {t(
                        "тестирование обработки сообщений (message processing)",
                      )}
                    </ListItem>
                  </List>
                  <Text fw={300}>
                    {t(
                      "Внесены необходимые изменения для соответствия требованиям.",
                    )}
                  </Text>
                  <Text fw={300}>
                    {t(
                      "По итогам тестирования компания получила сертификат соответствия стандартам безопасности, что позволило распространять SDK на рынки Европы и США.",
                    )}
                  </Text>
                </Stack>
              }
            />
          </ProjectGrid>
        </article>

        <article className={styles.job}>
          <CompanyCard
            fromTo="04/2020 - 10/2020"
            period={formatResumePeriod(
              locale,
              getPeriod("2020-04-01", "2020-10-01"),
            )}
            name={t('ООО "Маяк"')}
            position={t(
              "Инженер отдела сопровождения и разработки программного обеспечения",
            )}
            city={t("Иркутск")}
            link="https://www.slata.ru/"
          />
          <ProjectGrid>
            <Project
              name={t("Моя Слата")}
              subtitle={t("Сеть супермаркетов")}
              goal={t(
                "Перевести действующее приложение, написанное на Xamarin, на Swift, выпустить приложение в AppStore.",
              )}
              architecture="MVC"
              technologies={{
                languages: ["Swift"],
                uiLibraries: ["Storyboard", "XIB"],
                frameworks: [
                  "Realm",
                  "BarcodeScanner",
                  "YandexMobileMetrica",
                  t("FacebookSDK (аналитика)"),
                  "Firebase Messaging",
                  "URLSession",
                ],
              }}
              description={
                <Stack gap="xs">
                  <Text fw={300}>
                    {t(
                      'Разработал нативное клиентское приложение "Моя Слата".',
                    )}
                  </Text>
                  <Text fw={300}>
                    {t("Пользователь имел следующие возможности:")}
                  </Text>
                  <List>
                    <ListItem>
                      {t("Получить информацию о купонах на скидку в магазине")}
                    </ListItem>
                    <ListItem>
                      {t("Посмотреть каталог акционных товаров")}
                    </ListItem>
                    <ListItem>
                      {t(
                        'Воспользоваться программой лояльности "Фреш-Карта", которая позволяла предоставить кассиру штрих код и списать бонусные баллы.',
                      )}
                    </ListItem>
                    <ListItem>
                      {t(
                        "Отсканировать штрих-код товара в магазине для уточнения стоимости.",
                      )}
                    </ListItem>
                  </List>
                  <Text fw={300}>
                    {t(
                      "После разработки приложения был выпущен релиз с последующими выпусками обновлений, в которых вносились изменения, повышающие работоспособность приложения.",
                    )}
                  </Text>
                </Stack>
              }
              imgUrls={[
                "/GregorStarkov/my-slata-1.jpg",
                "/GregorStarkov/my-slata-2.jpg",
                "/GregorStarkov/my-slata-3.jpg",
                "/GregorStarkov/my-slata-4.jpg",
                "/GregorStarkov/my-slata-5.jpg",
                "/GregorStarkov/my-slata-6.jpg",
              ]}
            />
          </ProjectGrid>
        </article>
      </div>
    </ResumeSection>
  );
};

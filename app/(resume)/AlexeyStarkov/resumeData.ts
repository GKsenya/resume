import {
  IconActivityHeartbeat,
  IconBox,
  IconCode,
  IconDatabase,
  IconDatabaseExport,
  IconGitBranch,
  IconHierarchy3,
  IconLeaf,
  IconMessages,
  IconTable,
} from "@tabler/icons-react";
import type { Locale } from "i18n/locales";
import type { EducationItem } from "types";
import type { Contact } from "../GregorStarkov2/contacts";

type Localized<T> = Record<Locale, T>;

type Project = {
  name: Localized<string>;
  goal: Localized<string>;
  details: Localized<string[]>;
  architecture: "Монолит" | "Микросервисы";
  technologies: string[];
  completed?: boolean;
  aiTools?: string[];
};

export const contacts: readonly Contact[] = [
  {
    label: "Телефон",
    value: "+7 901 633 83 95",
    href: "tel:+79016338395",
    icon: "phone",
  },
  {
    label: "Телефон",
    value: "+7 950 112 85 41",
    href: "tel:+79501128541",
    icon: "phone",
  },
  {
    label: "Telegram",
    value: "@starkovaleksey",
    href: "https://t.me/starkovaleksey",
    icon: "telegram",
  },
  {
    label: "Email",
    value: "starkovaleksey2017@gmail.com",
    href: "mailto:starkovaleksey2017@gmail.com",
    icon: "email",
  },
];

export const projects: Project[] = [
  {
    name: {
      ru: "Транспортная компания, автомобильные перевозки",
      en: "Road freight transportation company",
    },
    goal: {
      ru: "Бэкенд приложения создан с нуля для интеграции информационных систем компании с поставщиками данных: топливными компаниями и агрегаторами.",
      en: "Built the backend from scratch to integrate the company's information systems with data providers, including fuel companies and data aggregators.",
    },
    details: {
      ru: [
        "Создал систему аутентификации на базе Keycloak с администрированием учётных записей пользователей.",
        "Реализовал регистрацию компаний с проверкой их наличия в контуре 1С.",
        "Подготовил, согласовал и реализовал интеграции с 1С заказчика (заказы, документы и платежи), API Каргоран (заявки, отклики и справочники) и топливными компаниями Свой Клуб, Роснефть, Газпромнефть и Ликард (инициализация топливных карт, списки карт и платёжные коды).",
        "Создал систему авансирования перевозчиков с передачей данных в 1С и отслеживанием статуса заявки.",
        "Разработал подсистему автопарка для администрирования водителей, тягачей и прицепов с синхронизацией с 1С и Каргоран.",
        "Настроил push-уведомления для перевозчиков при обновлении данных в Каргоран.",
        "Добавил уведомления для пользователей при актуализации заказов и документов.",
      ],
      en: [
        "Built a Keycloak-based authentication system with user account administration.",
        "Implemented company registration with verification against the 1C system.",
        "Designed, agreed on and implemented integrations with the customer's 1C system (orders, documents and payments), the Cargoran API (requests, responses and reference data), and fuel providers Svoy Klub, Rosneft, Gazpromneft and Likard (fuel card initialization, card lists and payment codes).",
        "Built a carrier advance payment system with 1C data transfer and request status tracking.",
        "Developed a fleet subsystem for administering drivers, tractors and trailers, synchronized with 1C and Cargoran.",
        "Set up push notifications for carriers when Cargoran data changes.",
        "Added user notifications for order and document updates.",
      ],
    },
    architecture: "Монолит",
    technologies: ["Java (JDK 25)", "Spring Boot 3/4 (миграция)", "Keycloak"],
    aiTools: ["Claude Code", "Codex", "Spec Kit"],
  },
  {
    name: {
      ru: "Транспортная компания, морские перевозки",
      en: "Sea freight transportation company",
    },
    goal: {
      ru: "Интегрировал холодное хранилище навигационных данных с системой поставщика. Проект прошёл приёмочные испытания и введён в эксплуатацию.",
      en: "Integrated cold storage for navigation data with the provider's system. The project passed acceptance testing and went into production.",
    },
    details: {
      ru: [
        "Настроил и отладил интеграции с клиентскими сервисами для получения, верификации, обработки и хранения данных.",
        "Доработал и оптимизировал сервисы интеграции и обработки данных.",
        "Реализовал отчётность и аналитику для поддержки бизнес-процессов.",
        "Внедрил и поддерживал разграничение доступа к данным.",
        "Разработал и протестировал API для синхронизации данных и контроля результатов обработки.",
        "Настроил асинхронный обмен между сервисами с контролем последовательности и целостности данных.",
        "Внедрил логирование, мониторинг и отслеживание инцидентов.",
        "Проводил код-ревью, исправлял ошибки и оптимизировал сервисы для повышения производительности и надёжности.",
      ],
      en: [
        "Set up and debugged client service integrations for data retrieval, verification, processing and storage.",
        "Enhanced and optimized integration and data processing services.",
        "Implemented reporting and analytics to support business processes.",
        "Introduced and maintained data access controls.",
        "Developed and tested APIs for data synchronization and monitoring processing results.",
        "Set up asynchronous inter-service messaging with sequencing and data integrity checks.",
        "Introduced logging, monitoring and incident tracking.",
        "Reviewed code, fixed defects and optimized services for performance and reliability.",
      ],
    },
    architecture: "Микросервисы",
    technologies: [
      "Java",
      "Spring Boot",
      "Apache Kafka",
      "PostgreSQL",
      "Apache NiFi",
      "Atoll",
    ],
  },
  {
    name: {
      ru: "Транспортная компания, пассажирские перевозки",
      en: "Passenger transportation company",
    },
    goal: {
      ru: "Проект выведен на стадию MVP.",
      en: "The project reached the MVP stage.",
    },
    details: {
      ru: [
        "Доработал подсистемы аутентификации, расписаний, водителей, путевых листов и перевозчиков для повышения стабильности и удобства.",
        "Доработал чат на WebSocket для обмена сообщениями в реальном времени.",
        "Добавил push-уведомления о ключевых событиях.",
        "Реализовал отслеживание инцидентов.",
        "Реализовал CRUD-операции, доступ к БД через JPA и интеграцию с Firebase для синхронизации данных.",
      ],
      en: [
        "Improved authentication, scheduling, driver, waybill and carrier subsystems for stability and usability.",
        "Refined the WebSocket chat module for real-time messaging.",
        "Added push notifications for key events.",
        "Implemented incident tracking.",
        "Implemented CRUD operations, database access through JPA and Firebase integration for data synchronization.",
      ],
    },
    architecture: "Монолит",
    technologies: ["Java", "Spring Boot", "WebSocket", "JPA", "Firebase"],
  },
  {
    name: { ru: "Оператор сотовой связи", en: "Mobile network operator" },
    goal: {
      ru: "Автоматизировал корпоративное казначейство и банковскую отчётность через интеграцию банковских выписок с биллинговой и учётной системой компании.",
      en: "Automated corporate treasury and bank reporting by integrating bank statements into the company's billing and accounting core system.",
    },
    details: {
      ru: [
        "Настроил полный цикл получения и обработки итоговых банковских выписок по ISO 20022 (XML camt.053).",
        "Реализовал запросы к банковскому шлюзу по расписанию с повторами при сетевых сбоях и контролем таймаутов.",
        "Добавил XSD-валидацию и десериализацию camt.053 в доменные модели через JAXB и Jackson XML с обработкой остатков, комиссий и мультивалютных транзакций.",
        "Обеспечил транзакционную и идемпотентную запись платежей без дублирования проводок при повторной загрузке выписок.",
        "Внедрил структурированное логирование и аудит этапов конвейера от запроса до сохранения с корреляционными ID для диагностики расхождений при сверке.",
      ],
      en: [
        "Automated end-to-end retrieval and processing of closing bank statements under ISO 20022 (XML camt.053).",
        "Implemented scheduled requests to the bank gateway with retries on network failures and timeout control.",
        "Implemented XSD validation and camt.053 deserialization into domain models via JAXB and Jackson XML, covering balances, fees and multi-currency transactions.",
        "Ensured transactional, idempotent payment writes so that repeated statement loads did not duplicate entries.",
        "Added structured logging and auditing from request to persistence, with correlation IDs for diagnosing reconciliation discrepancies.",
      ],
    },
    architecture: "Монолит",
    technologies: ["Java", "Spring Boot", "JAXB", "Jackson XML"],
    completed: true,
  },
  {
    name: { ru: "Финансовая организация", en: "Financial organization" },
    goal: {
      ru: "Автоматизировал кредитный конвейер для приёма, скоринга и многоэтапного согласования заявок физических лиц.",
      en: "Automated intake, scoring and multi-stage approval for retail loan applications.",
    },
    details: {
      ru: [
        "Спроектировал и разработал бэкенд-сервис оркестрации кредитных заявок на Apache Kafka и Camunda 7.",
        "Реализовал асинхронный приём заявок из внешних и внутренних каналов через Kafka с дедупликацией сообщений и проверкой на активные дубли.",
        "На основе BPMN-схемы разработал Java-делегаты Camunda 7 для проверки полноты анкет, маршрутизации неполных заявок на доукомплектование через Kafka и запуска скоринга и согласования.",
        "Реализовал управление жизненным циклом и статусами заявки с историей этапов и аудитом решений и согласований.",
        "Настроил интеграцию с модулем выдачи кредитов через Kafka с гарантией доставки итогового пакета данных после согласования.",
      ],
      en: [
        "Designed and built a backend orchestration service for loan applications with Apache Kafka and Camunda 7.",
        "Implemented asynchronous intake from external and internal Kafka channels with message deduplication and active duplicate checks.",
        "Implemented Camunda 7 Java delegates from the BPMN schema to validate completeness, route incomplete applications for completion via Kafka, and launch scoring and approval.",
        "Managed the application lifecycle and status model with stage history and an audit trail of decisions and approvals.",
        "Integrated with the loan disbursement module via Kafka with guaranteed delivery of the final data package after approval.",
      ],
    },
    architecture: "Монолит",
    technologies: ["Java", "Spring Boot", "Camunda 7", "Apache Kafka"],
    completed: true,
  },
];

type EarlierJob = {
  company: Localized<string>;
  period: string;
  role:
    | "Начальник отдела автоматизации"
    | "Специалист отдела автоматизации"
    | "Начальник отдела сопровождения банковских операций";
  description: Localized<string>;
};

export const earlierJobs: EarlierJob[] = [
  {
    company: { ru: "ПАО Банк ЮГРА", en: "Bank UGRA PJSC" },
    period: "01/2014 — 09/2017",
    role: "Начальник отдела автоматизации",
    description: {
      ru: "Настройка и сопровождение сети операционного офиса в Иркутске, банкоматов и платёжных терминалов.",
      en: "Set up and maintained the Irkutsk office network, ATMs and payment terminals.",
    },
  },
  {
    company: { ru: "МОСОБЛБАНК", en: "MOSOBLBANK" },
    period: "11/2012 — 12/2013",
    role: "Начальник отдела автоматизации",
    description: {
      ru: "Сопровождение сети офиса в Иркутске, банкоматов и платёжных терминалов. Поддержка открытия филиала.",
      en: "Maintained the Irkutsk office network, ATMs and payment terminals, and supported the branch opening.",
    },
  },
  {
    company: { ru: "Банк ИТБ", en: "ITB Bank" },
    period: "09/2010 — 10/2012",
    role: "Специалист отдела автоматизации",
    description: {
      ru: "Сопровождение сети филиала в Иркутске, платёжных терминалов, АРМ КБР для отчётности и системы отправки платежей.",
      en: "Maintained the Irkutsk branch network, payment terminals, the KBR reporting workstation and the payment submission system.",
    },
  },
  {
    company: { ru: "ВТБ 24 (ПАО)", en: "VTB 24 (PJSC)" },
    period: "08/2003 — 12/2009",
    role: "Начальник отдела сопровождения банковских операций",
    description: {
      ru: "Руководство операционным подразделением филиала в Иркутске, банковская отчётность, претензионная работа и миграция филиала.",
      en: "Managed the Irkutsk branch operations support department, covering bank reporting, claims and branch migration.",
    },
  },
  {
    company: { ru: "Инкомбанк", en: "Inkombank" },
    period: "07/1999 — 12/2001",
    role: "Начальник отдела автоматизации",
    description: {
      ru: "Сопровождение сети филиала в Иркутске и передача филиала на баланс головной организации в Москве.",
      en: "Maintained the Irkutsk branch network and supported the branch's transfer to the balance sheet of the Moscow head office.",
    },
  },
  {
    company: { ru: "Банк БАМкредит", en: "BAMkredit Bank" },
    period: "04/1994 — 08/1998",
    role: "Начальник отдела автоматизации",
    description: {
      ru: "Сопровождение информационной сети филиала в Бодайбо.",
      en: "Maintained the Bodaibo branch network.",
    },
  },
  {
    company: { ru: "УМТСиС АО «Лензолото»", en: "UMTSiS, Lenzoloto JSC" },
    period: "01/1992 — 03/1994",
    role: "Специалист отдела автоматизации",
    description: {
      ru: "Сопровождение информационной сети организации в Бодайбо.",
      en: "Maintained the corporate network in Bodaibo.",
    },
  },
];

export const skillGroups = [
  { label: "Языки", icon: IconCode, items: ["Java"] },
  {
    label: "Экосистема Spring",
    icon: IconLeaf,
    items: [
      "Spring Core",
      "Spring Boot",
      "Spring Web",
      "Spring Security",
      "Spring Data",
    ],
  },
  {
    label: "Доступ к данным и ORM",
    icon: IconTable,
    items: ["JDBC", "JPA", "Spring Data JPA", "jOOQ", "MyBatis"],
  },
  {
    label: "Хранение данных",
    icon: IconDatabase,
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    label: "Сборка и VCS",
    icon: IconGitBranch,
    items: ["Maven", "Gradle", "Git"],
  },
  {
    label: "Контейнеризация и CI/CD",
    icon: IconBox,
    items: ["Docker", "Docker Compose", "Kubernetes (base)"],
  },
  {
    label: "Мониторинг и логирование",
    icon: IconActivityHeartbeat,
    items: ["SLF4J", "Logback", "Spring Boot Actuator"],
  },
  {
    label: "Миграции БД",
    icon: IconDatabaseExport,
    items: ["Liquibase", "Flyway"],
  },
  {
    label: "Брокеры сообщений",
    icon: IconMessages,
    items: ["Apache Kafka", "RabbitMQ"],
  },
  { label: "Оркестрация", icon: IconHierarchy3, items: ["Camunda 7"] },
];

export const education: Localized<EducationItem[]> = {
  ru: [
    {
      institution: "ИСХИ",
      faculty: "Экономический факультет",
      period: "1987–1991",
    },
    {
      institution: "GLO Academy",
      name: "Web / JavaScript",
      period: "2019–2020",
    },
    { institution: "SkillBox", name: "Java / Spring Boot", period: "2021" },
  ],
  en: [
    {
      institution: "Irkutsk Agricultural Engineering Institute (ISKhI)",
      faculty: "Faculty of Economics",
      period: "1987–1991",
    },
    {
      institution: "GLO Academy",
      name: "Web / JavaScript",
      period: "2019–2020",
    },
    { institution: "SkillBox", name: "Java / Spring Boot", period: "2021" },
  ],
};

export const recommendation = {
  ru: {
    author: "Туйсус Евгений",
    initials: "ЕТ",
    text: "За период работы в команде Алексей существенно расширил свою техническую экспертизу и вырос как специалист. Он брал на себя всё более сложные задачи, неизменно обеспечивая растущее качество кода и значимый вклад в общий успех проектов. Рекомендую Алексея как сильного, самостоятельного и надёжного разработчика программного обеспечения.",
  },
  en: {
    author: "Evgeny Tuysus",
    initials: "ET",
    text: "During his time on the team, Alexey significantly expanded his technical expertise and grew as a specialist. He took on increasingly complex tasks, consistently delivering higher code quality and making a meaningful contribution to the overall success of our projects. I recommend Alexey as a strong, self-driven and reliable software developer.",
  },
} satisfies Localized<{ author: string; initials: string; text: string }>;

import {
  IconBrandReact,
  IconBrush,
  IconBug,
  IconChartBar,
  IconChecklist,
  IconCode,
  IconContainer,
  IconDeviceTabletCode,
  IconDots,
  IconForms,
  IconGitBranch,
  IconPackage,
  IconShield,
  IconTimeline,
} from "@tabler/icons-react";

export const skillIcons = {
  "Языки и технологии": IconCode,
  "Фреймворки и библиотеки": IconBrandReact,
  "UI-компоненты и стилизация": IconBrush,
  "Графика и карты": IconChartBar,
  "Работа с формами и валидацией": IconForms,
  "Документация и дизайн системы": IconDeviceTabletCode,
  "API и безопасность": IconShield,
  Тестирование: IconBug,
  "Системы контроля версий": IconGitBranch,
  "Сборка и управление зависимостями": IconPackage,
  "Инструменты автоматизации": IconContainer,
  "Методологии разработки": IconTimeline,
  "Управление проектами": IconChecklist,
  "Прочие технологии": IconDots,
};

export const skills = [
  {
    name: "Языки и технологии",
    items: ["JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    name: "Фреймворки и библиотеки",
    items: [
      "React",
      "React Query",
      "React-Redux",
      "Astro",
      "Express.js",
      "Node.js",
      "Lingui",
    ],
  },
  {
    name: "API и безопасность",
    items: [
      "REST",
      "Axios",
      "WordPress REST API",
      "Swagger",
      "Keycloak",
      "ldapjs",
    ],
  },
  {
    name: "UI-компоненты и стилизация",
    items: [
      "MaterialUI",
      "Mantine",
      "Styled Components",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    name: "Графика и карты",
    items: ["amcharts", "Recharts", "Deck.gl", "Mapbox"],
  },
  {
    name: "Сборка и управление зависимостями",
    items: ["Webpack", "Vite", "NPM"],
  },
  {
    name: "Инструменты автоматизации",
    items: ["Docker", "Docker compose", "Gitlab CI/CD"],
  },
  {
    name: "Работа с формами и валидацией",
    items: ["yup", "zod", "react-hook-form"],
  },
  {
    name: "Документация и дизайн системы",
    items: ["Storybook", "Figma", "Confluence"],
  },
  {
    name: "Тестирование",
    items: ["Jest", "Playwright"],
  },
  {
    name: "Системы контроля версий",
    items: ["Git"],
  },
  {
    name: "Методологии разработки",
    items: ["Agile/Scrum"],
  },
  {
    name: "Управление проектами",
    items: ["Redmine", "Jira"],
  },
  {
    name: "Прочие технологии",
    items: [
      "Java",
      "Spring",
      "Maven",
      "Python",
      "Angular",
      "Angular Material",
      "ng-lightning",
    ],
  },
] satisfies { name: keyof typeof skillIcons; items: string[] }[];

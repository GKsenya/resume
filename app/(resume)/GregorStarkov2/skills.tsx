"use client";

import { useTranslate } from "i18n/provider";

import {
  IconArchive,
  IconBroadcast,
  IconBuildingArch,
  IconCode,
  IconDatabase,
  IconDeviceAnalytics,
  IconFilePlus,
  IconGeometry,
  IconLayout,
  IconMap,
  IconNotification,
  IconPackage,
  IconRocket,
  IconShieldCode,
  IconStack3,
  IconWall,
} from "@tabler/icons-react";
import { ResumeSection } from "./section";
import { SkillGrid } from "./skillGrid";

const data = [
  {
    icon: IconCode,
    name: "Языки",
    items: ["Swift", "Objective-C"],
  },
  {
    icon: IconLayout,
    name: "UI & Layout",
    items: [
      "UIKit",
      "SwiftUI",
      "Storyboard",
      "Programmatic UI",
      "Anchors",
      "SnapKit",
      "PinLayout",
    ],
  },
  {
    icon: IconDatabase,
    name: "Хранение данных",
    items: [
      "Core Data",
      "SwiftData",
      "Realm",
      "Keychain",
      "UserDefaults",
      "NSCache",
    ],
  },
  {
    icon: IconBuildingArch,
    name: "Архитектуры",
    items: ["MVP", "MVC", "MVVM", "VIPER", "Clean Swift", "TCA"],
  },
  {
    icon: IconBroadcast,
    name: "Работа с сетью",
    items: ["URLSession", "Alamofire", "Moya"],
  },
  {
    icon: IconWall,
    name: "Модульность",
    items: ["Kotlin Multiplatform", "SPM", "Tuist"],
  },
  {
    icon: IconPackage,
    name: "Менеджеры зависимостей",
    items: ["CocoaPods", "Swift Package Manager"],
  },
  {
    icon: IconRocket,
    name: "Реактивное программирование",
    items: ["Combine"],
  },
  {
    icon: IconGeometry,
    name: "Анимация",
    items: ["Lottie", "SVProgressHUD"],
  },
  {
    icon: IconShieldCode,
    name: "Криптография",
    items: ["CryptoKit", "CommonCrypto"],
  },

  {
    icon: IconArchive,
    name: "DI",
    items: ["Swinject", "Needle"],
  },
  {
    icon: IconFilePlus,
    name: "CodeGen",
    items: ["R.swift", "Sourcery", "SwiftGen"],
  },
  {
    icon: IconDeviceAnalytics,
    name: "Метрики",
    items: ["Яндекс.Метрика", "Facebook"],
  },
  {
    icon: IconMap,
    name: "Карты",
    items: ["Apple MapKit"],
  },
  {
    icon: IconNotification,
    name: "Пуш-уведомления",
    items: ["Firebase Messaging"],
  },

  {
    icon: IconStack3,
    name: "Прочие фреймворки",
    items: ["SwiftyMenu", "PhoneNumberKit", "BarcodeScanner"],
  },
];

export function Skills() {
  const t = useTranslate();
  return (
    <ResumeSection id="skills" title={t("Навыки")}>
      <SkillGrid
        groups={data.map(({ name, icon, items }) => ({
          name: t(name),
          icon,
          items: items.map((item) => t(item)),
        }))}
      />
    </ResumeSection>
  );
}

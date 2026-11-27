import type { AllMessages } from "@lingui/core";

export const templates: AllMessages = {
  ru: {
    "Открыть сайт {name}": ["Открыть сайт ", ["name"]],
    "Открыть: {caption}": ["Открыть: ", ["caption"]],
    "02 мая 1996 ({age})": ["02 мая 1996 (", ["age"], ")"],
    "{name} · скриншот {number}": [["name"], " · скриншот ", ["number"]],
  },
  en: {
    "Открыть сайт {name}": ["Open the ", ["name"], " website"],
    "Открыть: {caption}": ["Open: ", ["caption"]],
    "02 мая 1996 ({age})": ["May 2, 1996 (", ["age"], ")"],
    "{name} · скриншот {number}": [["name"], " · screenshot ", ["number"]],
  },
};

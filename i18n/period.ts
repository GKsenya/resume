import { periodFormatter } from "utils";
import type { Locale } from "./locales";

export function formatResumePeriod(
  locale: Locale,
  period: Parameters<typeof periodFormatter>[0],
  yearsOnly = false,
) {
  if (locale === "ru") return periodFormatter(period, { yearsOnly });

  const { month, year } = period;
  const unit = (value: number, name: "year" | "month") =>
    new Intl.NumberFormat(locale, {
      style: "unit",
      unit: name,
      unitDisplay: "long",
    }).format(value);

  return [
    year ? unit(year, "year") : "",
    month && !yearsOnly ? unit(month, "month") : "",
  ]
    .filter(Boolean)
    .join(" ");
}

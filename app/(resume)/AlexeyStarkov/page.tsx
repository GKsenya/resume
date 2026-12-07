import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { alexeyPath } from "./profile";
import { Resume } from "./resume";

const locale = "ru";
export const metadata = pageMetadata(locale, "alexey");

export default function AlexeyStarkovPage() {
  return (
    <LocalizedPage locale={locale} path={alexeyPath}>
      <Resume locale={locale} />
    </LocalizedPage>
  );
}

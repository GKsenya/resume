import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { alexeyPath } from "../../(resume)/AlexeyStarkov/profile";
import { Resume } from "../../(resume)/AlexeyStarkov/resume";

const locale = "en";
export const metadata = pageMetadata(locale, "alexey");

export default function AlexeyStarkovPage() {
  return (
    <LocalizedPage locale={locale} path={alexeyPath}>
      <Resume locale={locale} />
    </LocalizedPage>
  );
}

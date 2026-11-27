import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { Resume } from "../../(resume)/GregorStarkov2/resume";

const locale = "en";
export const metadata = pageMetadata(locale, "georgiy");

export default function GeorgiyStarkovPage() {
  return (
    <LocalizedPage locale={locale} path="/GregorStarkov2/">
      <Resume locale={locale} />
    </LocalizedPage>
  );
}

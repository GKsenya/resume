import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { Resume } from "../GregorStarkov2/resume";

const locale = "ru";
export const metadata = pageMetadata(locale, "georgiy");

export default function GeorgiyStarkovPage() {
  return (
    <LocalizedPage locale={locale} path="/GregorStarkov/">
      <Resume locale={locale} />
    </LocalizedPage>
  );
}

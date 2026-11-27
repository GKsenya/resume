import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { Resume } from "./resume";

const locale = "ru";
export const metadata = pageMetadata(locale, "ksenia");

export default function KseniaStarkovaPage() {
  return (
    <LocalizedPage locale={locale} path="/KseniaStarkova/">
      <Resume />
    </LocalizedPage>
  );
}

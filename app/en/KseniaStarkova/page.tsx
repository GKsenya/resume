import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { Resume } from "../../(resume)/KseniaStarkova/resume";

const locale = "en";
export const metadata = pageMetadata(locale, "ksenia");

export default function KseniaStarkovaPage() {
  return (
    <LocalizedPage locale={locale} path="/KseniaStarkova/">
      <Resume />
    </LocalizedPage>
  );
}

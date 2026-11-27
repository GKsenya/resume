import { pageMetadata } from "i18n/pageMetadata";
import { LocalizedPage } from "i18n/provider";
import { Home } from "../localizedHome";

const locale = "en";
export const metadata = pageMetadata(locale, "home");

export default function HomePage() {
  return (
    <LocalizedPage locale={locale} path="/">
      <Home locale={locale} />
    </LocalizedPage>
  );
}

import InfoPage from "../../components/pages/InfoPage";
import { infoMetadata } from "../../lib/seo";
export const metadata = infoMetadata("about", "en");

export default function Page() {
  return <InfoPage page="contact" lang="en" />;
}
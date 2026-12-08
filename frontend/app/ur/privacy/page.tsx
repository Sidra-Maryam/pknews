import InfoPage from "../../../components/pages/InfoPage";
import { infoMetadata } from "../../../lib/seo";
export const metadata = infoMetadata("about", "ur");

export default function Page() {
  return <InfoPage page="privacy" lang="ur" />;
}
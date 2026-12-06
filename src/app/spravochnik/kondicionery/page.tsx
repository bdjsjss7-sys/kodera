import { RemainingGuide, remainingMetadata } from "@/components/RemainingService";
import { acSection } from "@/lib/remaining-ac";

export const metadata = remainingMetadata(acSection, true);

export default function Page() {
  return <RemainingGuide section={acSection} />;
}

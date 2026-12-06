import { AirService, remainingMetadata } from "@/components/RemainingService";
import { acSection } from "@/lib/remaining-ac";

export const metadata = remainingMetadata(acSection);

export default function Page() {
  return <AirService section={acSection} />;
}

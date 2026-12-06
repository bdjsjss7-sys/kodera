import { RemainingGuide, remainingMetadata } from "@/components/RemainingService";
import { waterSection } from "@/lib/remaining-water";

export const metadata = remainingMetadata(waterSection, true);

export default function Page() {
  return <RemainingGuide section={waterSection} />;
}

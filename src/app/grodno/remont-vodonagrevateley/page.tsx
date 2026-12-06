import { RemainingService, remainingMetadata } from "@/components/RemainingService";
import { waterSection } from "@/lib/remaining-water";

export const metadata = remainingMetadata(waterSection);

export default function Page() {
  return <RemainingService section={waterSection} />;
}

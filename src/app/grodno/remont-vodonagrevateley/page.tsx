import { WaterService, remainingMetadata } from "@/components/RemainingService";
import { waterSection } from "@/lib/remaining-water";

export const metadata = remainingMetadata(waterSection);

export default function Page() {
  return <WaterService section={waterSection} />;
}

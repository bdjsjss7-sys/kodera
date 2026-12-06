import { RemainingService, remainingMetadata } from "@/components/RemainingService";
import { steamSection } from "@/lib/remaining-steam";

export const metadata = remainingMetadata(steamSection);

export default function Page() {
  return <RemainingService section={steamSection} />;
}

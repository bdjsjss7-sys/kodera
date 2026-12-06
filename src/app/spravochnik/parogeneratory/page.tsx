import { RemainingGuide, remainingMetadata } from "@/components/RemainingService";
import { steamSection } from "@/lib/remaining-steam";

export const metadata = remainingMetadata(steamSection, true);

export default function Page() {
  return <RemainingGuide section={steamSection} />;
}

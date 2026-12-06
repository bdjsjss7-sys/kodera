import { SteamService, remainingMetadata } from "@/components/RemainingService";
import { steamSection } from "@/lib/remaining-steam";

export const metadata = remainingMetadata(steamSection);

export default function Page() {
  return <SteamService section={steamSection} />;
}

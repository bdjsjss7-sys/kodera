import { RemainingLibrary, remainingLibraryMetadata } from "@/components/RemainingService";
import { steamSection } from "@/lib/remaining-steam";

export const metadata = remainingLibraryMetadata(steamSection);

export default function Page() {
  return <RemainingLibrary section={steamSection} />;
}

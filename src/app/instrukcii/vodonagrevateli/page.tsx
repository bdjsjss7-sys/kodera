import { RemainingLibrary, remainingLibraryMetadata } from "@/components/RemainingService";
import { waterSection } from "@/lib/remaining-water";

export const metadata = remainingLibraryMetadata(waterSection);

export default function Page() {
  return <RemainingLibrary section={waterSection} />;
}

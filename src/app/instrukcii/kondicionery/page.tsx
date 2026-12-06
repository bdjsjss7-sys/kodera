import { RemainingLibrary, remainingLibraryMetadata } from "@/components/RemainingService";
import { acSection } from "@/lib/remaining-ac";

export const metadata = remainingLibraryMetadata(acSection);

export default function Page() {
  return <RemainingLibrary section={acSection} />;
}

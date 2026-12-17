import { TradePage, tradeMetadata } from "@/components/TradePage";
import { water } from "@/lib/trades/water";

export const metadata = tradeMetadata(water);

export default function Page() {
  return <TradePage trade={water} />;
}

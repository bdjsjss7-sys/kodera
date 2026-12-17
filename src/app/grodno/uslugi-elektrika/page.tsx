import { TradePage, tradeMetadata } from "@/components/TradePage";
import { power } from "@/lib/trades/power";

export const metadata = tradeMetadata(power);

export default function Page() {
  return <TradePage trade={power} />;
}

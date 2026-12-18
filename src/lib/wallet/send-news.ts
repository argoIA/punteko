import type { Delivery } from "@/domain/delivery";
import type { NewsMessage } from "@/domain/google-wallet";
import { pushAppleUpdates } from "./apple-push";
import { requestAccessToken } from "./google-api";
import { sendGoogleNews } from "./google-news";

const BATCH_SIZE = 20;
const BATCH_INTERVAL_MS = 1000;

export async function sendNews(news: NewsMessage, passIds: string[]): Promise<Delivery[]> {
  const deliveries: Delivery[] = [];
  const accessToken = requestAccessToken();
  accessToken.catch(() => {});

  for (let start = 0; start < passIds.length; start += BATCH_SIZE) {
    if (start > 0) {
      await new Promise((resolve) => setTimeout(resolve, BATCH_INTERVAL_MS));
    }
    const batch = passIds.slice(start, start + BATCH_SIZE);
    const [appleDeliveries, ...googleDeliveries] = await Promise.all([
      pushAppleUpdates(batch).catch((error) => [rejected(error)]),
      ...batch.map((passId) =>
        accessToken.then((token) => sendGoogleNews(news, passId, token)).catch(rejected),
      ),
    ]);
    deliveries.push(...appleDeliveries, ...googleDeliveries);
  }

  return deliveries;
}

function rejected(error: unknown): Delivery {
  console.error("News delivery failed:", error);
  return "rejected";
}

export type Delivery = "accepted" | "rejected" | "skipped";

export function hasFailedCompletely(deliveries: Delivery[]): boolean {
  return deliveries.includes("rejected") && !deliveries.includes("accepted");
}

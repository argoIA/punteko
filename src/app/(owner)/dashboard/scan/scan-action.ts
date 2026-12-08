export const SCAN_ACTIONS = {
  stamp: "Sellar",
  redeem: "Canjear",
};

export type ScanAction = keyof typeof SCAN_ACTIONS;

export function isScanAction(value: unknown): value is ScanAction {
  return typeof value === "string" && Object.hasOwn(SCAN_ACTIONS, value);
}

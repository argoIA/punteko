export const SCAN_ACTIONS = {
  sellar: "Sellar",
  canjear: "Canjear",
};

export type ScanAction = keyof typeof SCAN_ACTIONS;

export function isScanAction(value: unknown): value is ScanAction {
  return typeof value === "string" && Object.hasOwn(SCAN_ACTIONS, value);
}

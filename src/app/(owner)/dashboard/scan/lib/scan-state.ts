import type { ScanResult } from "../actions";

export type ScanState = { kind: "default" } | { kind: "loading" } | ScanResult;

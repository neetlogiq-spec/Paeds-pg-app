import type { CaseRecord } from "../src/lib/types";
import { bloodGasBatch1 } from "./blood-gas-batch-1";
import { bloodGasBatch2 } from "./blood-gas-batch-2";
import { ecgBatch1 } from "./ecg-batch-1";
import { ecgBatch2 } from "./ecg-batch-2";
import { xrayBatch1, xrayBatch1New, xrayBatch1Swap } from "./xray-batch-1";
import { xrayBatch2 } from "./xray-batch-2";

export { modules } from "./modules";

// Add each new batch here, then run `npm run seed:build`.
export const allCases: CaseRecord[] = [...bloodGasBatch1, ...bloodGasBatch2, ...xrayBatch1, ...xrayBatch1New, ...xrayBatch1Swap, ...xrayBatch2, ...ecgBatch1, ...ecgBatch2];

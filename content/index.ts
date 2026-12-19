import type { CaseRecord } from "../src/lib/types";
import { bloodGasBatch1 } from "./blood-gas-batch-1";
import { ecgBatch1 } from "./ecg-batch-1";
import { xrayBatch1 } from "./xray-batch-1";

export { modules } from "./modules";

// Add each new batch here, then run `npm run seed:build`.
export const allCases: CaseRecord[] = [...bloodGasBatch1, ...xrayBatch1, ...ecgBatch1];

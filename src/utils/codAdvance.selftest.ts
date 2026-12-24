// Run: npx ts-node src/utils/codAdvance.selftest.ts (or `npm test`)
import assert from "assert";
import { codAdvanceFor } from "./codAdvance";

assert.strictEqual(codAdvanceFor([{ quantity: 1 }], 25000), 500);
assert.strictEqual(codAdvanceFor([{ quantity: 5 }], 125000), 2500, "5 of one laptop");
assert.strictEqual(codAdvanceFor([1, 1, 1, 1, 1].map((quantity) => ({ quantity })), 125000), 2500, "5 different laptops");
assert.strictEqual(codAdvanceFor([{ quantity: 2 }, { quantity: 1 }], 60000), 1500, "mixed lines");
assert.strictEqual(codAdvanceFor([{ quantity: 3 }], 1200), 1200, "never more than the order total");

console.log("codAdvance.selftest: all assertions passed");

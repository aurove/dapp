import assert from "node:assert/strict";
import test from "node:test";

import { isRedeemBlockedThisEpoch } from "./redeem-epoch-lock";

test("blocks when lastVoted is at or after epoch start", () => {
  assert.equal(isRedeemBlockedThisEpoch(100n, 100n), true);
  assert.equal(isRedeemBlockedThisEpoch(150n, 100n), true);
});

test("allows when lastVoted is before epoch start", () => {
  assert.equal(isRedeemBlockedThisEpoch(99n, 100n), false);
  assert.equal(isRedeemBlockedThisEpoch(0n, 100n), false);
});

import assert from "node:assert/strict";
import test from "node:test";

import { isProductionAnalyticsHost, PRODUCTION_ANALYTICS_HOSTS } from "./production-host";

test("allowlist is the public production hostnames", () => {
  assert.deepEqual(PRODUCTION_ANALYTICS_HOSTS, ["aurove.xyz", "www.aurove.xyz"]);
});

test("allows aurove.xyz and www.aurove.xyz only", () => {
  assert.equal(isProductionAnalyticsHost("aurove.xyz"), true);
  assert.equal(isProductionAnalyticsHost("www.aurove.xyz"), true);
  assert.equal(isProductionAnalyticsHost("AUROVE.XYZ"), true);
  assert.equal(isProductionAnalyticsHost("WWW.Aurove.xyz"), true);
  assert.equal(isProductionAnalyticsHost("aurove.xyz."), true);
  assert.equal(isProductionAnalyticsHost("  www.aurove.xyz  "), true);

  assert.equal(isProductionAnalyticsHost("localhost"), false);
  assert.equal(isProductionAnalyticsHost("127.0.0.1"), false);
  assert.equal(isProductionAnalyticsHost("::1"), false);
  assert.equal(isProductionAnalyticsHost("testnet.aurove.xyz"), false);
  assert.equal(isProductionAnalyticsHost("mezo-fractals.vercel.app"), false);
  assert.equal(isProductionAnalyticsHost("mezo-fractals-eldra-abc.vercel.app"), false);
  assert.equal(isProductionAnalyticsHost("aurove.xyz.evil.com"), false);
  assert.equal(isProductionAnalyticsHost("notaurove.xyz"), false);
  assert.equal(isProductionAnalyticsHost("www.aurove.xyz.evil.com"), false);
  assert.equal(isProductionAnalyticsHost(""), false);
});

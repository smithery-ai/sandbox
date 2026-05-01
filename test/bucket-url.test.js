import test from "node:test";
import assert from "node:assert/strict";
import { buildBucketUrl } from "../src/bucket-url.js";

test("returns bucket-only url when key is omitted", () => {
  assert.equal(buildBucketUrl({ bucket: "traces" }), "https://r2.example.com/traces");
});

test("appends key when provided", () => {
  assert.equal(
    buildBucketUrl({ bucket: "traces", key: "run-123/trace.zip" }),
    "https://r2.example.com/traces/run-123/trace.zip",
  );
});

test("respects custom base", () => {
  assert.equal(
    buildBucketUrl({ bucket: "traces", base: "https://artifacts.smithery.dev" }),
    "https://artifacts.smithery.dev/traces",
  );
});

test("throws when bucket is missing", () => {
  assert.throws(() => buildBucketUrl({}), /bucket is required/);
});

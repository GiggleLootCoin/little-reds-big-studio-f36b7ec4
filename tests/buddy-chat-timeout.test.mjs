import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const server = await readFile("src/server.ts", "utf8");
const runtime = await readFile("src/lib/studio-runtime-impl.ts", "utf8");

test("Buddy chat external fallbacks have one abortable timeout per request", () => {
  assert.match(server, /const controller = new AbortController\(\)/);
  assert.match(server, /signal: controller\.signal/);
  assert.match(server, /finally \{\s*clearTimeout\(timer\)/);
});

test("Buddy chat uses a bounded free-route timeout and advances through fallbacks", () => {
  assert.match(runtime, /prepared\.capability === "chat"\s*\? 18000/);
  assert.match(runtime, /const result = await Promise\.race\(\[/);
  assert.match(runtime, /failures\.push\(/);
});

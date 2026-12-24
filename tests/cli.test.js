import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const bin = resolve(root, "bin", "sce-dense-preflight.js");
const fixture = resolve(here, "fixtures", "sample-inquiry.json");

function cli(...args) {
  return spawnSync(process.execPath, [bin, ...args], { cwd: root, encoding: "utf8" });
}

test("CLI version matches package metadata", () => {
  const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
  const result = cli("--version");
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), pkg.version);
});

test("CLI help states purpose and calculation boundary", () => {
  const result = cli("--help");
  assert.equal(result.status, 0);
  assert.match(result.stdout, /RFQ preflight checklist/i);
  assert.match(result.stdout, /does not calculate/i);
});

test("CLI exposes machine-readable official sources", () => {
  const result = cli("sources", "--json");
  assert.equal(result.status, 0);
  const sources = JSON.parse(result.stdout);
  assert.equal(sources.length, 7);
  assert.ok(sources.every((item) => item.url.startsWith("https://www.shconque.com/a/")));
});

test("CLI exposes both qualitative feed routes", () => {
  const result = cli("routes", "--json");
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout).map((item) => item.id), ["blow-tank", "continuous-rotary-valve"]);
});

test("CLI exposes six review areas", () => {
  const result = cli("areas", "--json");
  assert.equal(result.status, 0);
  assert.equal(JSON.parse(result.stdout).length, 6);
});

test("CLI exposes the ten-field blank template", () => {
  const result = cli("template");
  assert.equal(result.status, 0);
  const template = JSON.parse(result.stdout);
  assert.equal(Object.keys(template).length, 10);
  assert.ok(Object.values(template).every((value) => value === ""));
});

test("CLI emits a JSON brief for a file", () => {
  const result = cli("brief", fixture, "--json");
  assert.equal(result.status, 0);
  const brief = JSON.parse(result.stdout);
  assert.equal(brief.audit.summary.provided, 10);
  assert.equal(brief.sourceWebsite, "https://www.shconque.com/");
});

test("CLI emits a Markdown brief with official source links", () => {
  const result = cli("brief", fixture);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^# SCE dense-phase preflight brief/);
  assert.match(result.stdout, /https:\/\/www\.shconque\.com\/a\/n-622041202/);
  assert.match(result.stdout, /not an adequacy score/i);
});

test("CLI returns non-zero for unknown commands or missing files", () => {
  assert.equal(cli("not-a-command").status, 2);
  const result = cli("brief", "missing-file.json");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /^Error:/);
});

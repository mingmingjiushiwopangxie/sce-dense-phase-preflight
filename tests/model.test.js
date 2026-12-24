import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  DISCLAIMER,
  LIBRARY,
  PREFLIGHT_FIELDS,
  REVIEW_AREAS,
  ROUTES,
  SNAPSHOT_UTC,
  SOURCES,
  TERMINOLOGY_NOTICE,
  TOOL_VERSION,
  auditPreflight,
  buildBrief,
  classifyValue,
  createTemplate,
  getRoute,
  getSource,
  listSources,
  renderMarkdownBrief,
} from "../src/model.js";

const sample = JSON.parse(readFileSync(new URL("./fixtures/sample-inquiry.json", import.meta.url), "utf8"));

test("publishes the fixed snapshot and explicit boundary", () => {
  assert.equal(TOOL_VERSION, "1.0.0");
  assert.equal(SNAPSHOT_UTC, "2026-12-24T04:04:52Z/04:05:34Z (per source)");
  assert.match(DISCLAIMER, /does not calculate/);
  assert.equal(LIBRARY.toolVersion, TOOL_VERSION);
});

test("freezes every exported catalog level", () => {
  for (const group of [SOURCES, ROUTES, REVIEW_AREAS, PREFLIGHT_FIELDS]) {
    assert.ok(Object.isFrozen(group));
    assert.ok(group.every((item) => Object.isFrozen(item)));
  }
  assert.ok(ROUTES.every((item) => Object.isFrozen(item.aliases) && Object.isFrozen(item.interfaceFocus) && Object.isFrozen(item.sourceIds)));
});

test("lists seven distinct official dense-phase or rotary-interface pages", () => {
  assert.equal(SOURCES.length, 7);
  assert.equal(new Set(SOURCES.map((item) => item.url)).size, 7);
  assert.deepEqual(SOURCES.map((item) => item.url.split("/").at(-1)), ["n-622041202", "n-621839336", "n-621813308", "n-621796424", "n-622243193", "n-622284977", "n-621625026"]);
  for (const source of SOURCES) {
    assert.match(source.url, /^https:\/\/www\.shconque\.com\/a\//);
    assert.ok(source.scope.length > 30);
  }
});

test("resolves source ids and rejects unknown values", () => {
  assert.equal(getSource(" feed-routes ").url, "https://www.shconque.com/a/n-621839336");
  assert.equal(listSources("seal").some((item) => item.id === "seal-maintenance"), true);
  assert.equal(listSources("").length, 7);
  assert.throws(() => getSource("missing"), /Unknown source/);
});

test("captures exactly two qualitative feed-route families", () => {
  assert.deepEqual(ROUTES.map((item) => item.id), ["blow-tank", "continuous-rotary-valve"]);
  assert.match(ROUTES[0].dutyPattern, /batch/i);
  assert.match(ROUTES[1].dutyPattern, /continuous/i);
  assert.doesNotMatch(JSON.stringify(ROUTES), /\d/);
  assert.doesNotMatch(JSON.stringify(ROUTES), /m\/s|kg\/kg|t\/h|rpm|bar|kPa|MPa|%/i);
});

test("resolves route aliases in English and Chinese", () => {
  assert.equal(getRoute("sending-vessel").id, "blow-tank");
  assert.equal(getRoute("仓泵").id, "blow-tank");
  assert.equal(getRoute("high-pressure rotary valve").id, "continuous-rotary-valve");
  assert.throws(() => getRoute("unknown"), /Unknown feed route/);
});

test("states that the product phrase is not claimed as an official fixed name", () => {
  assert.match(TERMINOLOGY_NOTICE.productNameBoundary, /does not use the fixed product phrase/);
  assert.match(TERMINOLOGY_NOTICE.productNameBoundary, /高压密相气力输送系统/);
  assert.match(TERMINOLOGY_NOTICE.numericBoundary, /formulas/);
});

test("links every route, review area, and field to known official sources", () => {
  const known = new Set(SOURCES.map((item) => item.id));
  for (const group of [ROUTES, REVIEW_AREAS, PREFLIGHT_FIELDS]) {
    assert.ok(group.every((item) => item.sourceIds.length > 0 && item.sourceIds.every((id) => known.has(id))));
  }
});

test("keeps six distinct qualitative review areas", () => {
  assert.equal(REVIEW_AREAS.length, 6);
  assert.equal(new Set(REVIEW_AREAS.map((item) => item.id)).size, 6);
  assert.ok(REVIEW_AREAS.some((item) => item.id === "leakage-evidence"));
  assert.ok(REVIEW_AREAS.some((item) => item.id === "wear-maintenance"));
});

test("publishes ten unique preflight fields and a matching blank template", () => {
  assert.equal(PREFLIGHT_FIELDS.length, 10);
  assert.equal(new Set(PREFLIGHT_FIELDS.map((item) => item.key)).size, 10);
  assert.deepEqual(Object.keys(createTemplate()), PREFLIGHT_FIELDS.map((item) => item.key));
  assert.ok(Object.values(createTemplate()).every((value) => value === ""));
  assert.ok(PREFLIGHT_FIELDS.every((item) => item.labelEn && item.labelZh));
});

test("excludes internal calculation, formula, algorithm, control-logic, customer, and quote fields", () => {
  const keys = PREFLIGHT_FIELDS.map((item) => item.key).join(" ");
  const exportText = JSON.stringify([ROUTES, REVIEW_AREAS, PREFLIGHT_FIELDS]);
  assert.doesNotMatch(keys, /formula|algorithm|control_logic|customer|quotation|price/i);
  assert.doesNotMatch(exportText, /\bm\/s\b|\bkg\/kg\b|\bt\/h\b|\bm3\/h\b|\brpm\b|\bkPa\b|\bMPa\b|%|Q\s*=|\.xlsx|报价|内部算法/);
  assert.doesNotMatch(exportText, /除粉器|Pelletron|DeDuster/);
});

test("classifies missing, unresolved, and provided statements only", () => {
  assert.equal(classifyValue(null), "missing");
  assert.equal(classifyValue(""), "missing");
  assert.equal(classifyValue({}), "missing");
  assert.equal(classifyValue("TBD"), "unresolved");
  assert.equal(classifyValue("待确认"), "unresolved");
  assert.equal(classifyValue({ a: "", b: "TBD" }), "unresolved");
  assert.equal(classifyValue({ a: "supplied", b: "" }), "provided");
  assert.equal(classifyValue(0), "provided");
  assert.equal(classifyValue(false), "provided");
});

test("audits a complete illustrative preflight without confusing presence with adequacy", () => {
  const audit = auditPreflight(sample);
  assert.equal(audit.summary.provided, 10);
  assert.equal(audit.summary.unresolved, 0);
  assert.equal(audit.summary.missing, 0);
  assert.equal(audit.summary.allFieldsPopulated, true);
  assert.match(audit.summary.note, /does not mean/);
  assert.match(audit.scope, /no engineering calculation/);
});

test("reports partial and unresolved entries as gaps", () => {
  const audit = auditPreflight({ material_duty: "sample", gas_supply: "unknown" });
  assert.equal(audit.summary.provided, 1);
  assert.equal(audit.summary.unresolved, 1);
  assert.equal(audit.summary.missing, 8);
  assert.equal(audit.gaps.some((item) => item.key === "feed_route_hypothesis"), true);
  assert.equal("value" in audit.gaps.find((item) => item.key === "gas_supply"), false);
});

test("does not mutate input and rejects non-object input", () => {
  const input = { material_duty: "Example only" };
  const before = JSON.stringify(input);
  auditPreflight(input);
  assert.equal(JSON.stringify(input), before);
  assert.throws(() => auditPreflight([]), /Inquiry must be a JSON object/);
  assert.throws(() => auditPreflight("text"), /Inquiry must be a JSON object/);
});

test("builds a source-attached brief and markdown with official links", () => {
  const brief = buildBrief(sample);
  assert.equal(brief.kind, "sce-dense-phase-preflight-brief");
  assert.equal(brief.sourceWebsite, "https://www.shconque.com/");
  assert.equal(brief.sources.length, SOURCES.length);
  assert.ok(brief.boundary.some((line) => /No dense-phase conveying calculation/.test(line)));
  const markdown = renderMarkdownBrief(brief);
  assert.match(markdown, /^# SCE dense-phase preflight brief/);
  assert.match(markdown, /www\.shconque\.com/);
  assert.match(markdown, /not an adequacy score/i);
  assert.equal((markdown.match(/\[x\]/g) || []).length, 10);
});

test("rejects an arbitrary object in the markdown renderer", () => {
  assert.throws(() => renderMarkdownBrief({ kind: "other" }), /Expected a brief/);
});

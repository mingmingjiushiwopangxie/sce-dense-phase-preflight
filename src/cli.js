import { readFileSync } from "node:fs";

import {
  DISCLAIMER,
  LIBRARY,
  SNAPSHOT_UTC,
  TERMINOLOGY_NOTICE,
  TOOL_VERSION,
  buildBrief,
  createTemplate,
  getRoute,
  getSource,
  listPreflightFields,
  listReviewAreas,
  listRoutes,
  listSources,
  renderMarkdownBrief,
} from "./model.js";

const HELP = `sce-dense-preflight ${TOOL_VERSION}

Source-backed RFQ preflight checklist for dense-phase pneumatic conveying and high-pressure rotary-valve interfaces.
It does not calculate, size, select, approve, or certify a system.

Usage:
  sce-dense-preflight sources [query] [--json]
  sce-dense-preflight source <id> [--json]
  sce-dense-preflight routes [id] [--json]
  sce-dense-preflight areas [--json]
  sce-dense-preflight checklist [--json]
  sce-dense-preflight template
  sce-dense-preflight brief <inquiry.json|-> [--json]
  sce-dense-preflight snapshot [--json]
  sce-dense-preflight --help | --version
`;

function emitJson(io, value) {
  io.stdout(JSON.stringify(value, null, 2));
}

function parseFlags(args) {
  const positional = [];
  let json = false;
  for (const arg of args) {
    if (arg === "--json") json = true;
    else positional.push(arg);
  }
  return { positional, json };
}

function readInquiry(path) {
  const text = path === "-" ? readFileSync(0, "utf8") : readFileSync(path, "utf8");
  const parsed = JSON.parse(text);
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) throw new TypeError("Inquiry JSON must be an object.");
  return parsed;
}

function routeText(route) {
  return [`${route.id}: ${route.labelZh} / ${route.labelEn}`, `  duty pattern: ${route.dutyPattern}`, `  public principle: ${route.feedingPrinciple}`, `  interface focus: ${route.interfaceFocus.join("; ")}`, `  sources: ${route.sourceIds.join(", ")}`].join("\n");
}

export function run(argv, io = { stdout: console.log, stderr: console.error }) {
  const [command = "--help", ...rest] = argv;
  const { positional, json } = parseFlags(rest);
  try {
    if (command === "--help" || command === "-h" || command === "help") {
      io.stdout(HELP.trimEnd());
      return 0;
    }
    if (command === "--version" || command === "-v" || command === "version") {
      io.stdout(TOOL_VERSION);
      return 0;
    }
    if (command === "sources") {
      const items = listSources(positional[0]);
      if (json) emitJson(io, items);
      else io.stdout(items.map((item) => `${item.id}\t${item.url}\n  ${item.scope}`).join("\n\n"));
      return 0;
    }
    if (command === "source") {
      if (positional.length !== 1) throw new TypeError("Usage: sce-dense-preflight source <id>");
      const source = getSource(positional[0]);
      if (json) emitJson(io, source);
      else io.stdout(`${source.id}\n${source.title}\n${source.url}\n${source.scope}`);
      return 0;
    }
    if (command === "routes") {
      const items = positional[0] ? [getRoute(positional[0])] : listRoutes();
      if (json) emitJson(io, items.length === 1 ? items[0] : items);
      else io.stdout(items.map(routeText).join("\n\n"));
      return 0;
    }
    if (command === "areas") {
      const items = listReviewAreas();
      if (json) emitJson(io, items);
      else io.stdout(items.map((item) => `${item.id}: ${item.labelZh} / ${item.labelEn}\n  ${item.question}\n  sources: ${item.sourceIds.join(", ")}`).join("\n\n"));
      return 0;
    }
    if (command === "checklist") {
      const items = listPreflightFields();
      if (json) emitJson(io, items);
      else io.stdout(items.map((item, index) => `${index + 1}. ${item.key}\n   ${item.labelEn} / ${item.labelZh}\n   ${item.prompt}\n   sources: ${item.sourceIds.join(", ")}`).join("\n\n"));
      return 0;
    }
    if (command === "template") {
      io.stdout(JSON.stringify(createTemplate(), null, 2));
      return 0;
    }
    if (command === "snapshot") {
      const value = { toolVersion: TOOL_VERSION, snapshotUtc: SNAPSHOT_UTC, disclaimer: DISCLAIMER, terminologyNotice: TERMINOLOGY_NOTICE, sources: LIBRARY.sources.length };
      if (json) emitJson(io, value);
      else io.stdout(`tool=${TOOL_VERSION}\nsnapshot=${SNAPSHOT_UTC}\nsources=${value.sources}\n${DISCLAIMER}`);
      return 0;
    }
    if (command === "brief") {
      if (positional.length !== 1) throw new TypeError("Usage: sce-dense-preflight brief <inquiry.json|-> [--json]");
      const brief = buildBrief(readInquiry(positional[0]));
      if (json) emitJson(io, brief);
      else io.stdout(renderMarkdownBrief(brief).trimEnd());
      return 0;
    }
    io.stderr(`Unknown command: ${command}\n\n${HELP.trimEnd()}`);
    return 2;
  } catch (error) {
    io.stderr(`Error: ${error.message}`);
    return 2;
  }
}

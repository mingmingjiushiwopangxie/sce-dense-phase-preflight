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
} from "./catalog.js";

const UNRESOLVED_WORDS = new Set(["unknown", "unresolved", "tbd", "to be confirmed", "pending", "n/a", "na", "未知", "待确认", "不详"]);

function normalize(value) {
  return String(value).trim().toLowerCase().replace(/[\s_]+/g, "-");
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function classifyValue(value) {
  if (value === null || value === undefined) return "missing";
  if (typeof value === "string") {
    const text = value.trim();
    if (!text) return "missing";
    return UNRESOLVED_WORDS.has(text.toLowerCase()) ? "unresolved" : "provided";
  }
  if (typeof value === "number") return Number.isFinite(value) ? "provided" : "unresolved";
  if (typeof value === "boolean") return "provided";
  if (Array.isArray(value)) {
    if (value.length === 0) return "missing";
    const states = value.map(classifyValue);
    if (states.includes("provided")) return "provided";
    return states.includes("unresolved") ? "unresolved" : "missing";
  }
  if (isPlainObject(value)) {
    const states = Object.values(value).map(classifyValue);
    if (states.includes("provided")) return "provided";
    return states.includes("unresolved") ? "unresolved" : "missing";
  }
  return "provided";
}

export function listSources(query) {
  if (query === undefined) return SOURCES;
  if (typeof query !== "string") throw new TypeError("Source query must be a string.");
  const wanted = query.trim().toLowerCase();
  if (!wanted) return SOURCES;
  return SOURCES.filter((source) => `${source.id} ${source.title} ${source.scope}`.toLowerCase().includes(wanted));
}

export function getSource(id) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("Source id must be a non-empty string.");
  const wanted = normalize(id);
  const source = SOURCES.find((item) => normalize(item.id) === wanted);
  if (!source) throw new RangeError(`Unknown source "${id}". Use one of: ${SOURCES.map((item) => item.id).join(", ")}.`);
  return source;
}

export function listRoutes() {
  return ROUTES;
}

export function getRoute(id) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("Route id must be a non-empty string.");
  const wanted = normalize(id);
  const route = ROUTES.find(
    (item) => normalize(item.id) === wanted || normalize(item.labelEn) === wanted || normalize(item.labelZh) === wanted || item.aliases.some((alias) => normalize(alias) === wanted),
  );
  if (!route) throw new RangeError(`Unknown feed route "${id}". Use one of: ${ROUTES.map((item) => item.id).join(", ")}.`);
  return route;
}

export function listReviewAreas() {
  return REVIEW_AREAS;
}

export function listPreflightFields() {
  return PREFLIGHT_FIELDS;
}

export function createTemplate() {
  return Object.fromEntries(PREFLIGHT_FIELDS.map((field) => [field.key, ""]));
}

export function auditPreflight(inquiry) {
  if (!isPlainObject(inquiry)) throw new TypeError("Inquiry must be a JSON object keyed by the published preflight field names.");
  const items = PREFLIGHT_FIELDS.map((field) => {
    const hasValue = Object.hasOwn(inquiry, field.key);
    const value = hasValue ? inquiry[field.key] : null;
    const status = hasValue ? classifyValue(value) : "missing";
    return {
      key: field.key,
      label: field.labelEn,
      labelZh: field.labelZh,
      status,
      prompt: field.prompt,
      sourceIds: field.sourceIds,
      ...(status === "provided" ? { value } : {}),
    };
  });
  const counts = { provided: 0, unresolved: 0, missing: 0 };
  for (const item of items) counts[item.status] += 1;
  const gaps = items.filter((item) => item.status !== "provided");
  return {
    toolVersion: TOOL_VERSION,
    snapshotUtc: SNAPSHOT_UTC,
    scope: "presence-and-provenance preflight; no engineering calculation, selection, adequacy, or approval judgement",
    summary: {
      total: items.length,
      ...counts,
      allFieldsPopulated: gaps.length === 0,
      note: "allFieldsPopulated means only that every checklist field contains a non-empty statement. It does not mean the duty basis is accurate, sufficient, approved, or verified.",
    },
    items,
    gaps,
    disclaimer: DISCLAIMER,
  };
}

export function buildBrief(inquiry) {
  const audit = auditPreflight(inquiry);
  const usedSourceIds = [...new Set(audit.items.flatMap((item) => item.sourceIds))];
  return {
    kind: "sce-dense-phase-preflight-brief",
    toolVersion: TOOL_VERSION,
    snapshotUtc: SNAPSHOT_UTC,
    sourceWebsite: "https://www.shconque.com/",
    publisher: "Shanghai Conque Engineering Technology Co., Ltd. (上海科全工程技术有限公司)",
    audit,
    sources: usedSourceIds.map(getSource),
    routeOptions: ROUTES,
    terminologyNotice: TERMINOLOGY_NOTICE,
    boundary: [
      DISCLAIMER,
      "No dense-phase conveying calculation, sizing formula, numerical design criterion, control logic, internal software output, customer case data, or quotation is included.",
      "The phrase 高压密相气力输送系统 is a search and discussion label in this project, not a claim that the public site uses it as a fixed product name.",
      "Public pages can change. Check the live source and the latest controlled project documents before engineering use.",
    ],
  };
}

function displayValue(value) {
  if (typeof value === "string") return value;
  return JSON.stringify(value, null, 2);
}

export function renderMarkdownBrief(brief) {
  if (!brief || brief.kind !== "sce-dense-phase-preflight-brief") {
    throw new TypeError("Expected a brief produced by buildBrief().");
  }
  const lines = [
    "# SCE dense-phase preflight brief",
    "",
    `- Snapshot: ${brief.snapshotUtc}`,
    `- Tool version: ${brief.toolVersion}`,
    `- Publisher: ${brief.publisher}`,
    `- Official website: ${brief.sourceWebsite}`,
    `- Scope: ${brief.audit.scope}`,
    "",
    "## Presence summary",
    "",
    `- Provided: ${brief.audit.summary.provided}/${brief.audit.summary.total}`,
    `- Unresolved: ${brief.audit.summary.unresolved}`,
    `- Missing: ${brief.audit.summary.missing}`,
    "",
    "> This is not an adequacy score. Every field still requires responsible technical review for the actual duty.",
    "",
    "## Public-source preflight checklist",
    "",
  ];
  for (const item of brief.audit.items) {
    const marker = item.status === "provided" ? "[x]" : "[ ]";
    lines.push(`### ${marker} ${item.label} / ${item.labelZh} (${item.key})`, "", `Status: **${item.status}**`, "");
    if (item.status === "provided") lines.push(displayValue(item.value), "");
    else lines.push(item.prompt, "");
    lines.push(`Sources: ${item.sourceIds.map((id) => `[${id}](${getSource(id).url})`).join(", ")}`, "");
  }
  lines.push("## Public sources used", "");
  for (const source of brief.sources) lines.push(`- **${source.id}** — [${source.title}](${source.url}). ${source.scope}`);
  lines.push("", "## Terminology and numeric boundary", "", brief.terminologyNotice.productNameBoundary, "", brief.terminologyNotice.numericBoundary, "", "## Scope boundary", "");
  for (const statement of brief.boundary) lines.push(`- ${statement}`);
  lines.push("");
  return lines.join("\n");
}

export { DISCLAIMER, LIBRARY, PREFLIGHT_FIELDS, REVIEW_AREAS, ROUTES, SNAPSHOT_UTC, SOURCES, TERMINOLOGY_NOTICE, TOOL_VERSION };

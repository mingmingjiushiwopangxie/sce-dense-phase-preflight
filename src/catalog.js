function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
  }
  return value;
}

export const TOOL_VERSION = "1.0.0";
export const SNAPSHOT_UTC = "2026-12-24T04:04:52Z/04:05:34Z (per source)";

export const DISCLAIMER =
  "Editorial public-source RFQ preflight only. It checks whether discussion evidence is present; it does not calculate, size, select, approve, or certify a dense-phase conveying system or rotary-valve installation.";

export const SOURCES = deepFreeze([
  {
    id: "dense-overview",
    url: "https://www.shconque.com/a/n-622041202",
    title: "密相输送系统全解析：原理、关键参数与供料方式选型",
    scope: "Public account of dense-phase conveying, system blocks, and the two feed-route families.",
  },
  {
    id: "feed-routes",
    url: "https://www.shconque.com/a/n-621839336",
    title: "密相气力输送的两种供料路线：仓泵与连续式旋转阀供料及高压旋转阀选型闭环",
    scope: "Public comparison of batch sending-vessel feeding and continuous rotary-valve feeding; only qualitative route distinctions are captured here.",
  },
  {
    id: "field-acceptance",
    url: "https://www.shconque.com/a/n-621813308",
    title: "密相气力输送系统现场调试与验收：漏气量 · 管内风速 · 固气比",
    scope: "Public themes for commissioning and acceptance evidence, including leakage, gas-velocity basis, and solids-loading basis; calculation methods and criteria are excluded.",
  },
  {
    id: "pressure-leakage-review",
    url: "https://www.shconque.com/a/n-621796424",
    title: "密相气力输送的压差账本：高压旋转阀的间隙—漏气量—输送能力三级校核",
    scope: "Public discussion connecting the differential-pressure basis, clearance and leakage review, and capacity evidence; formulas and numerical limits are excluded.",
  },
  {
    id: "feed-capacity-evidence",
    url: "https://www.shconque.com/a/n-622243193",
    title: "高压旋转阀转速与容积效率：密相气力输送供料能力核算的五个要点",
    scope: "Public account of feed-performance evidence topics such as filling, speed, aeration effects, and field verification; calculations and numeric guidance are excluded.",
  },
  {
    id: "pressure-trend-diagnosis",
    url: "https://www.shconque.com/a/n-622284977",
    title: "密相气力输送压差升高怎么查：从压差曲线反推高压旋转阀间隙磨损的六步诊断与检修节奏",
    scope: "Public qualitative themes for pressure-trend observation, wear inspection, vent-balancing checks, and maintenance records.",
  },
  {
    id: "seal-maintenance",
    url: "https://www.shconque.com/a/n-621625026",
    title: "高压旋转阀侧盖密封腔积料故障维修与预防保养：国庆节前 3.5 bar 密相输送系统实战复盘",
    scope: "Public maintenance account covering seal-cavity condition, purge-air checks, safe isolation, and preventive-maintenance evidence.",
  },
]);

export const ROUTES = deepFreeze([
  {
    id: "blow-tank",
    labelZh: "仓泵（发送罐）间歇式",
    labelEn: "Blow tank / sending vessel (batch)",
    aliases: ["blow-tank", "sending-vessel", "batch", "仓泵", "发送罐", "间歇式"],
    dutyPattern: "batch or cyclic",
    feedingPrinciple: "The public page describes tank preparation, pressure application, discharge, and reset as a cycle.",
    interfaceFocus: ["pressure-boundary basis", "batch sequence and valve interface", "field evidence for the actual duty"],
    sourceIds: ["dense-overview", "feed-routes"],
  },
  {
    id: "continuous-rotary-valve",
    labelZh: "连续式高压旋转阀供料",
    labelEn: "Continuous high-pressure rotary-valve feeding",
    aliases: ["continuous-rotary-valve", "rotary-valve", "high-pressure-rotary-valve", "continuous", "连续式", "高压旋转阀", "高压旋转阀供料"],
    dutyPattern: "continuous feeding",
    feedingPrinciple: "The public page describes a rotary valve feeding material continuously into a pressure line while separating the supply side from the conveying line.",
    interfaceFocus: ["airlock and feeding function", "leakage and vent-balancing review", "filling, speed, and capacity evidence under the actual duty"],
    sourceIds: ["feed-routes", "feed-capacity-evidence", "pressure-leakage-review", "seal-maintenance"],
  },
]);

export const TERMINOLOGY_NOTICE = deepFreeze({
  productNameBoundary:
    "The public site discusses 密相气力输送 and high-pressure rotary-valve interfaces. It does not use the fixed product phrase 高压密相气力输送系统 on these captured pages; this tool therefore treats that phrase as a search and discussion label, not an official product name.",
  numericBoundary:
    "The source pages contain numerical examples, formulas, and operating guidance. Those values are deliberately excluded so the checklist cannot be mistaken for a design method or a merged numerical standard.",
});

export const REVIEW_AREAS = deepFreeze([
  {
    id: "system-boundary",
    labelZh: "系统边界与供料路线",
    labelEn: "System boundary and feed route",
    question: "Name the gas supply, feeding interface, pipeline, terminal separation, controls, and which feed-route family is being discussed.",
    sourceIds: ["dense-overview", "feed-routes"],
  },
  {
    id: "pressure-boundary",
    labelZh: "压差边界与接口",
    labelEn: "Differential-pressure boundary",
    question: "Identify the controlled document that defines the duty basis and the equipment interfaces that require responsible-engineer review.",
    sourceIds: ["feed-routes", "pressure-leakage-review"],
  },
  {
    id: "leakage-evidence",
    labelZh: "漏气与密封证据",
    labelEn: "Leakage and sealing evidence",
    question: "State what evidence will be recorded, under which operating condition, and at which boundary. This tool does not supply the calculation or limit.",
    sourceIds: ["field-acceptance", "pressure-leakage-review", "seal-maintenance"],
  },
  {
    id: "feed-evidence",
    labelZh: "供料能力证据",
    labelEn: "Feeding-performance evidence",
    question: "Record the evidence available for material filling behavior, speed selection, aeration effects, and actual feeding performance.",
    sourceIds: ["feed-capacity-evidence", "feed-routes"],
  },
  {
    id: "acceptance",
    labelZh: "调试与验收",
    labelEn: "Commissioning and acceptance",
    question: "List the measurements, operating states, locations, records, and responsible parties that form the acceptance evidence.",
    sourceIds: ["field-acceptance", "feed-capacity-evidence"],
  },
  {
    id: "wear-maintenance",
    labelZh: "压差趋势、磨损与密封维护",
    labelEn: "Pressure trend, wear, and seal maintenance",
    question: "Record pressure-trend context, inspection access, wear observations, vent-balancing checks, purge-air condition, and maintenance ownership.",
    sourceIds: ["pressure-trend-diagnosis", "seal-maintenance"],
  },
]);

export const PREFLIGHT_FIELDS = deepFreeze([
  {
    key: "material_duty",
    labelZh: "物料与目标任务",
    labelEn: "Material identity and target duty",
    prompt: "State the material form, the behavior already observed, the target delivery duty, and the operating pattern.",
    sourceIds: ["dense-overview", "feed-routes"],
  },
  {
    key: "route_and_pattern",
    labelZh: "输送路线与运行方式",
    labelEn: "Route and operating pattern",
    prompt: "Describe feed and discharge points, route constraints, and whether the process is continuous, batch, or intermittent.",
    sourceIds: ["dense-overview", "feed-routes"],
  },
  {
    key: "gas_supply",
    labelZh: "可用气源与处理",
    labelEn: "Available gas supply and treatment",
    prompt: "State the available gas type, treatment, and limits already set by the responsible project team.",
    sourceIds: ["dense-overview", "field-acceptance"],
  },
  {
    key: "feed_route_hypothesis",
    labelZh: "候选供料路线假设",
    labelEn: "Candidate feed-route hypothesis",
    prompt: "State whether a batch sending vessel, continuous rotary-valve feeding, or a comparison of both is being discussed. Treat it as unconfirmed until the duty is reviewed.",
    sourceIds: ["dense-overview", "feed-routes"],
  },
  {
    key: "pressure_boundary_documents",
    labelZh: "压差边界与受控文件",
    labelEn: "Differential-pressure boundary and controlled documents",
    prompt: "Name the drawings, data sheets, and responsible engineering documents that define the pressure boundary and interface review.",
    sourceIds: ["feed-routes", "pressure-leakage-review"],
  },
  {
    key: "leakage_verification_plan",
    labelZh: "漏气核验计划",
    labelEn: "Leakage verification plan",
    prompt: "State which measurements or records will be used, at which operating condition and boundary, and who accepts the method.",
    sourceIds: ["field-acceptance", "pressure-leakage-review", "seal-maintenance"],
  },
  {
    key: "feed_capacity_evidence",
    labelZh: "供料能力证据",
    labelEn: "Feeding-performance evidence",
    prompt: "Record the material-behavior observations, vendor or trial evidence, and field checks relevant to actual feeding performance.",
    sourceIds: ["feed-capacity-evidence", "feed-routes"],
  },
  {
    key: "acceptance_evidence",
    labelZh: "调试验收证据",
    labelEn: "Commissioning and acceptance evidence",
    prompt: "List the records to be produced, the operating state and location for each, and the responsible person who will review them.",
    sourceIds: ["field-acceptance", "feed-capacity-evidence"],
  },
  {
    key: "wear_seal_maintenance",
    labelZh: "磨损、密封与维护证据",
    labelEn: "Wear, seal, and maintenance evidence",
    prompt: "State pressure-trend records, wear-inspection access, vent or purge checks, isolation practice, and the maintenance owner.",
    sourceIds: ["pressure-trend-diagnosis", "seal-maintenance"],
  },
  {
    key: "responsibility_and_documents",
    labelZh: "职责边界与交付文件",
    labelEn: "Responsibility boundary and deliverables",
    prompt: "Clarify scope ownership, review approvals, interface documents, inspection or acceptance records, and change-control expectations.",
    sourceIds: ["dense-overview", "field-acceptance", "seal-maintenance"],
  },
]);

export const LIBRARY = deepFreeze({
  toolVersion: TOOL_VERSION,
  snapshotUtc: SNAPSHOT_UTC,
  disclaimer: DISCLAIMER,
  sources: SOURCES,
  routes: ROUTES,
  terminologyNotice: TERMINOLOGY_NOTICE,
  reviewAreas: REVIEW_AREAS,
  preflightFields: PREFLIGHT_FIELDS,
});

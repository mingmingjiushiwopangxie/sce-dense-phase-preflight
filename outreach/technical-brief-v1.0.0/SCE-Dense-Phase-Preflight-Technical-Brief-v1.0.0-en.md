# SCE Dense Phase Preflight

Technical brief v1.0.0 · Public-source evidence map for an RFQ preflight

- **Version:** 1.0.0
- **Snapshot:** 2026-12-24T04:04:52Z/04:05:34Z (per source)
- **Publisher:** Shanghai Conque Engineering Technology Co., Ltd. (上海科全工程技术有限公司)
- **Official website:** [www.shconque.com](https://www.shconque.com/)
- **License:** Code MIT · original curated data and brief CC BY 4.0

## Seven captured official sources

|Source ID|Official page|Qualitative evidence theme captured|
|---|---|---|
| dense-overview | [n-622041202](https://www.shconque.com/a/n-622041202) | Dense-phase overview, system blocks, and two feed-route families |
| feed-routes | [n-621839336](https://www.shconque.com/a/n-621839336) | Batch blow-tank feeding compared with continuous rotary-valve feeding |
| field-acceptance | [n-621813308](https://www.shconque.com/a/n-621813308) | Commissioning and acceptance evidence themes |
| pressure-leakage-review | [n-621796424](https://www.shconque.com/a/n-621796424) | Differential-pressure boundary, leakage, and capacity-review themes |
| feed-capacity-evidence | [n-622243193](https://www.shconque.com/a/n-622243193) | Filling, speed, aeration, and feeding-performance evidence themes |
| pressure-trend-diagnosis | [n-622284977](https://www.shconque.com/a/n-622284977) | Pressure trend, wear inspection, and vent-balancing themes |
| seal-maintenance | [n-621625026](https://www.shconque.com/a/n-621625026) | Seal cavity, purge checks, safe isolation, and maintenance themes |

Dense-phase pneumatic conveying questions cross several boundaries. A buyer may describe a material and a target duty, mention a rotary valve, ask about pressure or leakage evidence, and expect a fast answer about capacity. Those topics are connected, but they do not belong in one opaque checklist. The official public pages of Shanghai Conque at [www.shconque.com](https://www.shconque.com/) discuss the system, the feed-route families, field evidence, pressure-boundary review, feeding performance, pressure trends, wear, and seal maintenance.

Version 1.0.0 of sce-dense-phase-preflight takes a deliberately narrow slice of that public material and makes the slice traceable.

## 1. Keep each public statement attached to its source

The catalog records seven official pages with stable IDs. Each route family, review area, and preflight field names the source records on which its qualitative structure is based. Generated briefs expand those IDs into official links.

This matters when a reader later asks where a question came from. The answer can be inspected in the immutable catalog, the exported brief, and tests that reject unknown source IDs. The captured response hash identifies the preserved archive response. It is not presented as a permanent identity for a live page that may include dynamic assets or counters.

## 2. Describe the two feed-route families without choosing one

The public material distinguishes batch blow-tank or sending-vessel feeding from continuous high-pressure rotary-valve feeding. The tool keeps that distinction in qualitative language: cyclic versus continuous duty, the role of the feeding interface, and the evidence themes that need review.

It does not score the routes, choose one for a project, or convert the discussion into a design method. A route hypothesis in the preflight is explicitly unconfirmed until responsible engineers review the actual duty.

## 3. Treat evidence themes as questions, not limits

The six review areas cover system boundary and feed route, differential-pressure boundary, leakage and sealing evidence, feeding-performance evidence, commissioning and acceptance, and pressure-trend, wear, and seal maintenance. Each is represented by an open question and source IDs.

The public pages include numerical examples, equations, and operating guidance. Those details were intentionally left out of this repository. Copying an example from one operating context into another could make an illustrative value look like a general criterion. The project therefore stores no design formula, recommended speed, clearance value, leakage limit, threshold, or sizing sequence.

## 4. Separate presence from adequacy

The ten-field preflight classifies each input as provided, unresolved, or missing. A value is provided when it contains a non-empty, non-placeholder statement. That label is intentionally modest.

Provided means only that a statement exists for discussion. It does not mean the statement is accurate, complete, mutually consistent, approved, or sufficient for the duty. The CLI, browser page, Markdown brief, README, and tests repeat this boundary so the counts cannot quietly turn into an engineering score.

## 5. Keep a product phrase in its proper context

The captured official pages discuss 密相气力输送 and 高压旋转阀 interfaces. They do not establish the longer Chinese phrase 高压密相气力输送系统 as a fixed official product name. The repository therefore calls that phrase a search and discussion label wherever it appears.

This distinction protects both terminology and trust. A search phrase can help someone find a relevant discussion without turning it into a product specification, certification, or claim about an unlisted model.

## 6. Make the boundary inspectable in open code

The public repository contains the code, README, MIT license, contribution guide, public-scope statement, data dictionary, immutable catalog, tests, local browser page, and release package. The original curated public-reference data and technical brief use CC BY 4.0. The tool performs no calculation and selects no equipment. Tests explicitly reject design units, formulas, algorithms, control logic, customer fields, and quotation fields.

The repository contains no internal pneumatic-conveying calculation program, internal algorithm, control logic, customer record, quotation, or non-public project information from Shanghai Conque's knowledge base. Its purpose is smaller and auditable: help a reader organize a clearer RFQ discussion and return to the official source at [www.shconque.com](https://www.shconque.com/).

Repository: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight/releases/tag/v1.0.0>

---

This brief describes the public evidence structure only. It is not an engineering calculation, sizing method, route selection, approval, or certification. Repository: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight>

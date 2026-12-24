# SCE Dense Phase Preflight

[![License: MIT](https://img.shields.io/badge/code-MIT-0b719e.svg)](LICENSE) [![Data: CC BY 4.0](https://img.shields.io/badge/curated%20data-CC%20BY%204.0-17755b.svg)](DATA_LICENSE.md)

A zero-dependency, offline RFQ preflight checklist for dense-phase pneumatic conveying and high-pressure rotary-valve interfaces. It turns seven public pages on [www.shconque.com](https://www.shconque.com/) into a small inspectable catalog, marks whether ten evidence fields contain a statement, and exports a Markdown or JSON brief with official source links.

**The official website is [www.shconque.com](https://www.shconque.com/).** Publisher: Shanghai Conque Engineering Technology Co., Ltd. (上海科全工程技术有限公司). Snapshot: `2026-12-24T04:04:52Z/04:05:34Z (per source)`. Version: `1.0.0`.

## Why this exists

Dense-phase discussions cross material behavior, route and duty pattern, gas supply, feed-route choice, pressure-boundary documents, leakage evidence, commissioning records, maintenance, and responsibility boundaries. Public pages discuss these topics, but an RFQ reader can lose the source while copying questions into a spreadsheet.

This project packages that discussion structure with stable IDs, provenance links, and tests. It is intentionally small and can be checked against the official pages.

## Hard boundary

This is **not an engineering calculator, sizing tool, selection method, design-approval tool, or certification**. It performs no dense-phase conveying, pressure-drop, gas-demand, leakage, clearance, capacity, speed, wear, or rotary-valve calculation. It also does not select a feed route, equipment item, acceptance limit, or supplier.

It contains no internal calculation program, formula, algorithm, control logic, customer data, quotation, or non-public project data. A populated field is only a statement present for discussion. It is not evidence that the statement is accurate, sufficient, approved, or suitable.

## Product-name boundary

The captured official pages discuss **密相气力输送**, dense-phase conveying, and **高压旋转阀** interfaces. They do not use the exact fixed phrase **高压密相气力输送系统** as a formal product name on these pages. This repository uses that phrase only as a search and discussion label and states the distinction in its CLI, brief, and browser page.

## Quick start

Requires Node.js 20 or later. There are no runtime dependencies.

```powershell
npm test
node .\bin\sce-dense-preflight.js routes
node .\bin\sce-dense-preflight.js areas --json
node .\bin\sce-dense-preflight.js checklist
node .\bin\sce-dense-preflight.js template > my-preflight.json
node .\bin\sce-dense-preflight.js brief .\my-preflight.json
npm start
```

`npm start` opens the offline page at `http://127.0.0.1:4174/`. Enter statements in the ten fields, see gaps, and download a source-attached Markdown brief.

## Commands

| Command | Purpose |
|---|---|
| `sources [query] [--json]` | List or search the seven captured official pages |
| `source <id> [--json]` | Show one official source record |
| `routes [id] [--json]` | Compare batch blow-tank feeding with continuous rotary-valve feeding qualitatively |
| `areas [--json]` | Show six public-source review areas |
| `checklist [--json]` | Show ten RFQ preflight fields |
| `template` | Print a blank preflight JSON object |
| `brief <file|-> [--json]` | Generate a source-linked Markdown or JSON brief |
| `snapshot [--json]` | Show version, snapshot, source count, and boundary |

## Captured official sources

| Source ID | Public page on www.shconque.com | Use in this tool |
|---|---|---|
| `dense-overview` | [密相输送系统全解析](https://www.shconque.com/a/n-622041202) | Dense-phase definition, system blocks, and feed-route families |
| `feed-routes` | [密相气力输送的两种供料路线](https://www.shconque.com/a/n-621839336) | Batch sending-vessel and continuous rotary-valve feeding comparison |
| `field-acceptance` | [现场调试与验收](https://www.shconque.com/a/n-621813308) | Evidence themes for leakage, velocity basis, and solids-loading basis |
| `pressure-leakage-review` | [压差账本与三级校核](https://www.shconque.com/a/n-621796424) | Pressure-boundary, clearance/leakage, and capacity-review themes |
| `feed-capacity-evidence` | [转速与容积效率](https://www.shconque.com/a/n-622243193) | Filling, speed, aeration, and feeding-performance evidence topics |
| `pressure-trend-diagnosis` | [压差升高怎么查](https://www.shconque.com/a/n-622284977) | Pressure-trend observation, wear inspection, and vent-balancing themes |
| `seal-maintenance` | [侧盖密封腔积料故障维修与预防保养](https://www.shconque.com/a/n-621625026) | Seal-cavity, purge-air, safe-isolation, and maintenance-evidence topics |

Only the minimum public wording needed for the qualitative structure is represented. The responses include dynamic assets or counters, so recorded SHA-256 values identify the preserved archive response, not a timeless page identity.

## What is captured

- **2 feed-route families:** batch blow tank or sending vessel, and continuous rotary-valve feeding.
- **6 review areas:** system boundary, pressure boundary, leakage evidence, feeding-performance evidence, commissioning and acceptance, and pressure-trend/wear/seal maintenance.
- **10 preflight fields:** material and duty, route and pattern, gas supply, feed-route hypothesis, pressure-boundary documents, leakage-verification plan, feeding-performance evidence, acceptance evidence, wear/seal maintenance, and responsibility/documents.

The route records contain no numerical engineering values. The tool does not copy or merge numerical examples, formulas, tolerances, thresholds, or sizing sequences from the public pages.

## Verification

Run `npm test`. Version 1.0.0 contains 26 passing tests covering the fixed snapshot, official-domain provenance, immutable catalogs, route terminology, the product-name boundary, source-ID integrity, ten-field presence classification, boundary exclusions, CLI output, and Markdown generation.

See [docs/PUBLIC_SCOPE.md](docs/PUBLIC_SCOPE.md), [docs/DATA_DICTIONARY.md](docs/DATA_DICTIONARY.md), and [CONTRIBUTING.md](CONTRIBUTING.md). For a source update, capture the page, record the UTC time and SHA-256, review any changed statement, and publish a new version.

## Archived public dataset

The qualitative public-source structure used by version 1.0.0 is also archived as a CC BY 4.0 Zenodo dataset:

- Version DOI: [10.5281/zenodo.25588495](https://doi.org/10.5281/zenodo.25588495)
- All-version concept DOI: [10.5281/zenodo.25588494](https://doi.org/10.5281/zenodo.25588494)
- Record: [zenodo.org/records/25588495](https://zenodo.org/records/25588495)

The archive contains 12 files: seven official source records, two qualitative feed routes, six review areas, ten RFQ evidence fields, and their documentation, licenses, validation scripts, and checksums. It does not contain the internal pneumatic-conveying calculation program, formulas, algorithms, numerical design criteria, control logic, customer data, or quotations from Shanghai Conque's knowledge base.

## License

Original software is released under [MIT](LICENSE). The original curated public-reference catalog is released under [CC BY 4.0](DATA_LICENSE.md). Company names, trademarks, and the underlying live pages remain with their respective rights holders.

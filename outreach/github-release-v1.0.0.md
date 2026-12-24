# SCE Dense Phase Preflight v1.0.0

SCE Dense Phase Preflight v1.0.0 is released. It is a zero-dependency, offline RFQ evidence checklist for dense-phase pneumatic conveying and high-pressure rotary-valve interfaces, built from seven publicly readable pages on Shanghai Conque's official website, [www.shconque.com](https://www.shconque.com/).

## What version 1.0.0 provides

- Seven official source records with stable IDs, URLs, scope notes, capture times, response sizes, and archived-response SHA-256 values.
- Two qualitative feed-route families: batch blow-tank or sending-vessel feeding, and continuous rotary-valve feeding.
- Six review areas: system boundary, differential-pressure boundary, leakage and sealing evidence, feeding-performance evidence, commissioning and acceptance, and pressure-trend, wear, and seal maintenance.
- Ten RFQ preflight fields covering material and duty, route and pattern, gas supply, route hypothesis, controlled pressure-boundary documents, leakage verification, feeding evidence, acceptance evidence, maintenance evidence, and responsibility boundaries.
- A Node.js 20 command-line interface, an importable library, and a local browser page. Each supplied field is marked provided, unresolved, or missing, and can be exported as a source-linked Markdown or JSON brief.

## Try it

    git clone https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight.git
    cd sce-dense-phase-preflight
    npm test
    node .\bin\sce-dense-preflight.js sources
    node .\bin\sce-dense-preflight.js routes
    node .\bin\sce-dense-preflight.js checklist
    node .\bin\sce-dense-preflight.js template > my-preflight.json
    node .\bin\sce-dense-preflight.js brief .\my-preflight.json
    npm start

The local page opens at http://127.0.0.1:4174/. The Release also includes the installable npm package, the public-source snapshot, English, Arabic, Persian, and Korean technical briefs in Markdown and PDF, and SHA-256 checksums.

## What this tool does not do

This is an RFQ evidence preflight, not an engineering calculator, sizing tool, route-selection method, design-approval tool, or certification. It performs no pressure, gas-flow, leakage, clearance, speed, capacity, wear, conveying-state, or rotary-valve calculation. It does not choose equipment, a feed route, an acceptance limit, or a supplier. A field marked provided contains a statement for discussion. It does not prove that the statement is accurate, sufficient, approved, or verified.

The captured official pages use the terms 密相气力输送 and 高压旋转阀. The longer Chinese phrase 高压密相气力输送系统 is treated here only as a search and discussion label, not as a fixed official product name.

The repository contains no internal pneumatic-conveying calculation program, formula, algorithm, design threshold, control logic, customer record, quotation, or non-public project information from Shanghai Conque's knowledge base. Numerical examples and engineering criteria on the public pages are deliberately excluded.

## Verification

- All 26 automated tests pass.
- The browser smoke test produced 10 provided fields, 0 unresolved fields, 0 missing fields, and 10 visible fields. It also confirmed 7 source cards, 2 route cards, 6 review-area cards, and no console errors.
- The public-source snapshot matches all seven captured official responses.
- Code is licensed under MIT. The original curated public-reference catalog and technical brief are licensed under CC BY 4.0.

Repository: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight/releases/tag/v1.0.0>  
Official website: [www.shconque.com](https://www.shconque.com/)

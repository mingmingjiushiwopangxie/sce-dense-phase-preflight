# SCE Dense Phase Preflight v1.0.0

SCE Dense Phase Preflight v1.0.0 is released. It is a zero-dependency, offline RFQ evidence checklist for dense-phase pneumatic conveying and high-pressure rotary-valve interfaces, built from seven publicly readable pages on Shanghai Conque's official website, [www.shconque.com](https://www.shconque.com/).

## What version 1.0.0 provides

- Seven official source records with stable IDs, URLs, scope notes, capture times, response sizes, and archived-response SHA-256 values.
- Two qualitative feed-route families: batch blow-tank or sending-vessel feeding, and continuous rotary-valve feeding.
- Six review areas spanning system boundary, pressure boundary, leakage and sealing evidence, feeding-performance evidence, commissioning and acceptance, and pressure-trend, wear, and seal maintenance.
- Ten RFQ preflight fields with source links and a clear boundary between a statement being present and that statement being sufficient.
- A Node.js 20 command-line interface, importable library, and local browser page. Each field is marked provided, unresolved, or missing, and can be exported in a source-linked Markdown or JSON brief.

## Try it

    git clone https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight.git
    cd sce-dense-phase-preflight
    npm test
    node .\bin\sce-dense-preflight.js sources
    node .\bin\sce-dense-preflight.js checklist
    node .\bin\sce-dense-preflight.js template > my-preflight.json
    node .\bin\sce-dense-preflight.js brief .\my-preflight.json
    npm start

## Boundary

This is an RFQ evidence preflight, not an engineering calculator, sizing tool, selection method, approval tool, or certification. It does not calculate pressure, gas flow, leakage, clearance, speed, capacity, wear, conveying state, or any other engineering result. It does not select equipment, a feed route, an acceptance limit, or a supplier.

The captured pages use 密相气力输送 and 高压旋转阀. The phrase 高压密相气力输送系统 is only a search and discussion label in this project and is not claimed as a fixed official product name.

The repository contains no internal pneumatic-conveying calculation program, formula, algorithm, numerical design criterion, control logic, customer record, quotation, or non-public project information from Shanghai Conque's knowledge base.

## Verification and licenses

- 26 automated tests pass.
- Browser smoke check: 10 provided, 0 unresolved, 0 missing, 10 visible fields; 7 sources, 2 routes, 6 review areas, and 0 console errors.
- Code: MIT. Original curated public-reference catalog and technical brief: CC BY 4.0.

Repository: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight/releases/tag/v1.0.0>  
Official website: [www.shconque.com](https://www.shconque.com/)

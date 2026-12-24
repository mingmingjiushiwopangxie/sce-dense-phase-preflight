# Contributing

Contributions are welcome when they improve source traceability, clarity, accessibility, tests, or the offline workflow without turning this project into an engineering calculator.

## Allowed changes

- Correct a broken official `https://www.shconque.com/a/` link.
- Clarify a qualitative label, prompt, or boundary statement.
- Add tests for source IDs, immutable data, terminology, presence classification, CLI output, or accessibility.
- Improve the zero-dependency CLI or offline page.
- Capture a new reviewed source snapshot in a new version.

## Out of scope

- Formulas, calculations, numerical design criteria, sizing algorithms, control logic, acceptance limits, or engineering recommendations.
- Internal knowledge-base software, customer records, quotations, contracts, credentials, or non-public project data.
- Brand claims or wording that presents “高压密相气力输送系统” as an official fixed product name without a new primary official source.
- Hidden telemetry, network calls, or dependencies that prevent offline use.

## Pull request checks

1. Run `npm test`.
2. Confirm every catalog statement maps to one of the official source IDs.
3. Confirm no formula, calculation result, internal software, customer data, or quotation is introduced.
4. Record official URLs, UTC capture time, response byte count, and SHA-256 for any changed source snapshot.
5. Update `CHANGELOG.md` and tests when behavior or catalog data changes.

Do not silently rewrite a historical snapshot. Preserve it and publish a reviewed version with its own notes.

# Data dictionary

## Sources

Each `SOURCES` record has `id`, `url`, `title`, and `scope`. All URLs use the official public `https://www.shconque.com/a/` route.

## Feed routes

Each `ROUTES` record has a stable `id`, Chinese and English labels, aliases, qualitative `dutyPattern`, `feedingPrinciple`, `interfaceFocus`, and source IDs. These records store no numerical engineering value.

## Review areas

Each `REVIEW_AREAS` record has an ID, bilingual label, one open question, and source IDs. These are themes for evidence review, not approval criteria.

## Preflight fields

Each `PREFLIGHT_FIELDS` record has a stable JSON key, bilingual label, neutral prompt, and source IDs. `createTemplate()` emits these ten keys with blank strings.

## Presence status

- `missing`: absent, null, blank, or contains no populated children.
- `unresolved`: only a recognized placeholder such as `unknown`, `TBD`, `待确认`, or a non-finite number.
- `provided`: at least one non-placeholder statement is present.

The summary never converts these counts into an engineering score.

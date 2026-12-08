# Tasks: Design Refresh — "Tinta"

Checklist of work items. Mark `[x]` when done.

## FDES01 — Theme resolution and light fallback
- [x] `ThemeProvider`, `useColors`, `useThemedStyles` (`lib`)
- [x] Dark palette only for the dark scheme; unknown schemes resolve to light (`lib`)
- [x] **Validado** — `fdes01_*` (3 tests)

## FDES02 — Themed text tones
- [x] `tone` prop mapped to the active palette, defaulting to `ink` (`components`)
- [x] **Validado** — `fdes02_*` (2 tests)

## FDES03 — Palette through the theme hooks
- [x] Components and screens read colors from `useColors()` / `useThemedStyles()` (`components`, `app`)
- [x] No static palette imports or hardcoded hex values (`components`, `app`)
- [x] **Validado** — `fdes03_*` (2 tests)

## FDES04 — Movements home structure
- [x] Persistent search field and Filters trigger with an active-count badge (`app`)
- [x] Day sections with the localized date and the per-day net (`app`)
- [x] Amount-led rows (`components`)
- [x] **Validado** — `fdes04_*` (1 test)

## FDES05 — Filter sheet semantics
- [x] Applying a filter keeps the other active dimensions (`components`)
- [x] Clearing removes every dimension at once (`components`)
- [x] **Validado** — `fdes05_*` (2 tests)

## FDES06 — English copy
- [x] Settings uses `Sign out` for the destructive action (`app`)
- [x] **Validado** — `fdes06_*` (1 test)

## FDES07 — Accessible controls
- [x] Header action exposes its role and label (`components`)
- [x] **Validado** — `fdes07_*` (1 test)

## FDES08 — Motion
- [x] Reduced motion skips the sheet entrance/exit animation (`components`)
- [x] **Validado** — `fdes08_*` (1 test)

## Verification
- [x] `npm run typecheck` passes
- [x] `npm run lint` passes
- [x] `npm test` (jest-expo) passes
- [x] Web export builds (`expo export --platform web`)

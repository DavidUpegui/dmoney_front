# Tasks: System

Work blocks for `SYSTEM.md`. Each `FSYS` requirement is verified wherever the
behaviour lives (screens, hooks, the auth context).

## FSYS01 — Four states on every data screen
- [x] Loading state covered on tags, categories and movements; empty/content
      covered by their capability tests
- [x] **Validado** — `fsys01_*` (5 tests)

## FSYS02 — 401 clears the session and redirects
- [x] Added the client handler test and the auth-provider session-clearing test
- [x] **Validado** — `fsys02_*` (3 tests)

## FSYS03 — Server message on errors
- [x] Error states on tags, categories and movements show the server `message`
- [x] **Validado** — `fsys03_*` (3 tests)

## FSYS04 — Keyboard-safe form sheets
- [x] `Screen` reserves the keyboard height and scrolls the focused input into view (`components`, `lib`)
- [x] Wire `TextInput` focus and opt out inside modal sheets (`components`)
- [x] **Validado** — `fsys04_*` (3 tests)

## FSYS05 — COP money input
- [x] `money` helpers: format while typing and parse back to a number (`utils`)
- [x] `CurrencyInput` with the `$` prefix and `TextInput` leading slot (`components`)
- [x] `validateAmount` and `formatAmount` understand dots, commas and cents (`utils`)
- [x] Document the format in `docs/ui.md` (`docs`)
- [x] **Validado** — `fsys05_*` (4 tests)

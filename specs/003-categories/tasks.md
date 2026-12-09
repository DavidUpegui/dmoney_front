# Tasks: Categories

## FCAT01 — List categories
- [x] `useCategories` + `GET /api/categories` (`lib`)
- [x] Grouped rows with type badge (`app`)
- [x] **Validado** — `fcat01_*` (3 tests)

## FCAT02 — Empty state with create action
- [x] Empty state CTA; the FAB stays hidden while empty (`app`)
- [x] **Validado** — `fcat02_*` (2 tests)

## FCAT03 — Create a category
- [x] `useCreateCategory` + create form (`lib`, `app`)
- [x] Validation and `409` inline (`app`)
- [x] **Validado** — `fcat03_*` (5 tests)

## FCAT04 — Edit a category
- [x] `useEditCategory` invalidates list and detail (`lib`)
- [x] Prefilled edit form and `409` inline (`app`)
- [x] **Validado** — `fcat04_*` (7 tests)

## FCAT05 — Delete a category
- [x] Confirmation and `useDeleteCategory` (`lib`, `app`)
- [x] `409` inline when it still has movements (`app`)
- [x] **Validado** — `fcat05_*` (5 tests)

## FCAT06 — Category detail with subcategories
- [x] `useCategory` + `useSubcategories` (`lib`)
- [x] Detail screen with subcategory states and add action (`app`)
- [x] **Validado** — `fcat06_*` (7 tests)

## FCAT07 — Add a subcategory
- [x] `useCreateSubcategory` + form (`lib`, `app`)
- [x] Validation and `409` inline (`app`)
- [x] **Validado** — `fcat07_*` (6 tests)

## FCAT08 — Edit a subcategory
- [x] `useEditSubcategory` + prefilled form (`lib`, `app`)
- [x] `409` inline (`app`)
- [x] **Validado** — `fcat08_*` (5 tests)

## FCAT09 — Delete a subcategory
- [x] Confirmation and `useDeleteSubcategory` (`lib`, `app`)
- [x] `409` inline when it still has movements (`app`)
- [x] **Validado** — `fcat09_*` (5 tests)

## FCAT10 — Query invalidation
- [x] Create/edit/delete invalidate list, detail and subcategories (`lib`)
- [x] **Validado** — `fcat10_*` (1 tests)

## FCAT11 — Pick a category icon and color
- [x] Icon catalog, color palette and pickers (`components`, `lib`)
- [x] `CategoryForm` appearance section, default reset and preview (`components`)
- [x] Create/edit screens submit and clear icon/color (`app`)
- [x] **Validado** — `fcat11_*` (7 tests)

## FCAT12 — Render the category appearance
- [x] Tinted icon in the category list and detail (`app`)
- [x] Default icon and color when unset or unknown (`components`)
- [x] **Validado** — `fcat12_*` (3 tests)

## FCAT13 — Pick or inherit a subcategory appearance
- [x] `SubcategoryForm` icon/color with explicit inherit options (`components`)
- [x] Create/edit screens submit and clear icon/color (`app`)
- [x] **Validado** — `fcat13_*` (8 tests)

## FCAT14 — Render the effective subcategory appearance
- [x] Subcategory rows inherit the category's icon and color (`app`)
- [x] **Validado** — `fcat14_*` (3 tests)

## FCAT15 — Archive and restore categories and subcategories
- [x] `archivedAt` on the local model and API client (`types`, `lib`)
- [x] Archive/restore actions on the category detail and subcategory edit screens (`app`)
- [x] Archived marker in the category list and history (`app`)
- [x] Movement form excludes archived categories and subcategories (`components`)
- [x] **Validado** — `fcat15_*` (5 tests)

## FCAT16 — Merge a category
- [x] `useMergeCategory` invalidates categories and movements (`lib`)
- [x] Merge screen with same-type, active target category and subcategory (`app`)
- [x] Warning, validation and return to the list (`app`)
- [x] Entry point from the category detail (`app`)
- [x] **Validado** — `fcat16_*` (4 tests)

## FCAT17 — Merge a subcategory
- [x] `useMergeSubcategory` invalidates subcategories and movements (`lib`)
- [x] Merge screen with an active target in the same category (`app`)
- [x] Warning, validation and return to the category (`app`)
- [x] Entry point from the subcategory edit screen (`app`)
- [x] **Validado** — `fcat17_*` (3 tests)

## FCAT18 — Delete blocked in use
- [x] `ApiError.details` parsed from the response (`types`, `lib`)
- [x] Movement count and archive/move actions on the category detail (`app`)
- [x] Movement count and archive/move actions on the subcategory edit (`app`)
- [x] **Validado** — `fcat18_*` (4 tests)

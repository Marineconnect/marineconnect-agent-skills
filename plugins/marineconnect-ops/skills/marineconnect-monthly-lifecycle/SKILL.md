---
name: marineconnect-monthly-lifecycle
description: Inspect MarineConnect monthly lifecycle workflows. Use for monthly activation items, active next-month kits, projected deactivations, cutoff snapshots/items, payment-late reviews, monthly activation imports/history/templates, subscription import batches/rows/warnings, tenant pricing import batches/details/status, and lifecycle dashboard parity checks.
---

# MarineConnect Monthly Lifecycle

## Workflow
1. Identify cycle/month in UTC.
2. Inspect active/deactivation projections with monthly lifecycle list tools.
3. Inspect activation items/imports/history with `monthly_activation_*` tools.
4. Inspect cutoff snapshots with `monthly_cutoff_list_snapshots` and `monthly_cutoff_list_snapshot_items`.
5. Inspect payment-late reviews with `monthly_payment_late_list_reviews` and reactivation review tools.
6. Inspect import warning/status with subscription import and pricing import tools.

## Guardrails
- Validate/preview is allowed. Create/confirm/execute lifecycle writes are blocked in Phase 2.

## Output
- Cycle, item/import/snapshot ids, dashboard parity, late-payment status, blockers, and safe next action.

---
name: marineconnect-provider-marketplace
description: Inspect MarineConnect provider and marketplace workflows. Use for eSIM packages/products/receivables, physical SIM lookup by ICCID, voucher marketplace checkout status, marketplace prices, telephony calling-card CDR, provider package export, and non-Starlink provider marketplace operations.
---

# MarineConnect Provider Marketplace

## Workflow
1. Resolve customer/order/package/ICCID when available.
2. Inspect eSIM surfaces with `portal_esim_esim_view`, `portal_esim_my_physical_sims_view`, `portal_esim_products_view`, `portal_esim_solutions_services_view`, `portal_esim_receivables_view`.
3. Inspect packages with `esim_export_packages` and `esim_lookup_physical_sim_packages_by_iccid`.
4. Inspect checkout/marketplace status with `voucher_marketplace_get_checkout_status`, `finance_list_marketplace_prices`, eSIM checkout status/preview tools.
5. Inspect telephony with `portal_telephony_calling_cards_cdr_view`.

## Guardrails
- Do not create/recharge/fulfill/refund/activate marketplace or provider orders in Phase 2.

## Output
- Provider/product/order context, status, financial link, package evidence, and safe next action.

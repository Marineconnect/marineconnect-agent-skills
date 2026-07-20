---
name: marineconnect-pricing-quote
description: Work with MarineConnect pricing and quote workflows. Use for global plan price, tenant product pricing, device/vessel plan pricing, marketplace prices, quote building, subscription request price calculation, pricing import preview, vessel plan upsert preview, and questions about which price source should be used.
---

# MarineConnect Pricing Quote

## Workflow
1. Resolve tenant, device, plan, and pricing ids as needed.
2. Get global plans with `finance_list_subscription_plans` / `finance_get_subscription_plan`.
3. Get tenant prices with `finance_list_tenant_pricing` / `finance_get_tenant_pricing`.
4. Get device/vessel plan prices with `finance_list_vessel_plans` and related device subscription tools from discovery.
5. Build read-safe quote/price calculations with `finance_build_quote_from_devices` and `finance_calculate_subscription_request_price`.
6. Use preview tools only for imports/upserts; do not execute imports.

## Output
- Price source chain, resolved ids, quoted items, mismatches, currency assumptions, and next finance action.

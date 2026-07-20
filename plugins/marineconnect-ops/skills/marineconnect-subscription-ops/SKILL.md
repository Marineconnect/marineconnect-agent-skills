---
name: marineconnect-subscription-ops
description: Inspect MarineConnect subscriptions. Use for tenant subscription lookup, vessel/device subscription packages, service plans, subscription vessel plans, subscription request pricing context, renewal request reading, subscription import batches, tenant/device plan relationships, and SuperAdmin subscription questions.
---

# MarineConnect Subscription Ops

## Workflow
1. Resolve tenant/device/vessel first with tenant/device/fleet resolvers.
2. Inspect plans with `finance_list_subscription_plans` or `finance_get_subscription_plan`.
3. Inspect tenant/device/vessel subscription pricing with `finance_list_tenant_pricing`, `finance_list_vessel_plans`, and device subscription tools returned by discovery.
4. Inspect renewals with `subscription_renewal_list_requests`, `subscription_renewal_get_available_plans`, and `subscription_renewal_preview_price_calculation`.
5. Inspect import batches with subscription vessel import tools when the user asks about upload/import status.

## Guardrails
- Do not create, delete, deactivate, reactivate, opt-in, opt-out, or execute subscription mutations in Phase 2.

## Output
- Resolved tenant/device/vessel, current plans/pricing, request/import/renewal state, mismatches, and read-safe next action.

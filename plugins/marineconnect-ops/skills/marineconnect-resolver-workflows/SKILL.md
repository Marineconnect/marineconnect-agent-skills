---
name: marineconnect-resolver-workflows
description: Resolve MarineConnect business entities before calling id-scoped MCP tools. Use when a user gives tenant name, device label, kit id, service line, vessel name, fleet name, username, customer name, support ticket number, invoice number, plan name, pricing name, OAuth client, or any text value that needs a tenant_id, device_id, customer_id, invoice_id, ticket_id, plan_id, service_line_number, or other exact argument.
---

# MarineConnect Resolver Workflows

Resolve exact identifiers before using scoped tools.

## Resolver Pattern
1. Call `mcp_list_tools_by_role` with the original prompt and `include_planner: true`.
2. Use the planner resolver chain first.
3. Verify ambiguous matches by showing candidates and asking only if choosing automatically is risky.
4. Pass resolved ids to downstream tools.

## Common Resolvers
- Tenant name/email/phone -> `portal_tenants_list_view`, then use `tenant_id`.
- Device label/router/kit -> `tech_search_devices`, then use `device_id` or `kit_id`.
- Fleet/vessel -> `portal_fleet_management_fleets_view` or `portal_fleet_management_vessels_view`.
- Radius username/customer -> `portal_ict_customers_list_view`, then use `username` or `customer_id`.
- Support ticket -> `support_tickets_list_open`, `support_tickets_get_detail`, or direct `ticket_id` if numeric.
- Plan/pricing -> `finance_list_subscription_plans`, `finance_list_tenant_pricing`.
- Invoice/payment -> `finance_list_invoices`, then use `invoice_id` or payment order id.

## Baseline Rules
- Use the MarineConnect MCP server named `marineconnect`.
- Assume Phase 2 is read-safe: do not call write, mutation, opt-in, opt-out, deactivate, cancel, delete, or execute tools unless a later phase explicitly allows it.
- Access follows the signed-in account: SuperAdmin sees every tool, Finance and Technical see only the tools for their own work. If a tool is missing or answers `Access denied`, name the role it needs and stop.
- When the user gives a name, label, kit, service line, username, invoice number, or ticket number instead of an id, resolve the entity first before calling id-scoped tools.
- Use UTC for date/time filters unless a smartbox data-usage tool specifically requires a timezone parameter.
- Prefer DATA_ANALYTICS for telemetry, throughput, dashboard/report, and time-series questions when an equivalent analytics tool exists; use CORE for source-of-truth state, invoices, pricing, support tickets, admin, OAuth, Radius, and audit logs.
- Return concise evidence: tool chain, params, important rows/counts/status, risks, and recommended next action.

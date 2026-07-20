---
name: marineconnect-ict-network
description: Inspect MarineConnect ICT network operations. Use for ICT customers, online users, hotspot plans, bandwidth config, VPN networks, firewall templates, bulk recharge requests/items, router network usage, and internet-plan questions that are not primarily subscription finance.
---

# MarineConnect ICT Network

## Workflow
1. Resolve ICT customer with `portal_ict_customers_list_view` or `portal_ict_customers_detail_by_id_view`.
2. Inspect plan surfaces with `portal_ict_plan_hostspot_view`, `portal_ict_plan_bandwidth_view`, `portal_ict_plan_radius_list_view`.
3. Inspect VPN with `portal_ict_plan_vpn_view` or `portal_ict_plan_vpn_detail_by_id_view`.
4. Inspect firewall templates with `portal_ict_firewall_templates_view`.
5. Inspect bulk recharge with `ict_bulk_recharge_list_requests` and `ict_bulk_recharge_list_items`.
6. Use Radius skill for quota/radcheck/session depth.

## Output
- Customer/tenant context, plan/bandwidth/VPN/firewall state, active sessions if relevant, and operational gaps.

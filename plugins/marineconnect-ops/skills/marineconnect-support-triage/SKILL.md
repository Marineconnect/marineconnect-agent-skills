---
name: marineconnect-support-triage
description: Triage MarineConnect support tickets. Use when the user asks to list open/pending tickets, inspect ticket content, read ticket messages, diagnose customer requests, build a diagnostic plan, check router reboot requests from tickets, connect a ticket to tenant/device/customer context, or prepare a support response using MarineConnect MCP tools.
---

# MarineConnect Support Triage

## Workflow
1. Discover tools with `mcp_list_tools_by_role` using the ticket prompt.
2. If no ticket id is provided, call `support_tickets_list_open` or `support_tickets_list_pending`.
3. Call `support_tickets_get_detail` and `support_tickets_get_messages`.
4. Call `support_ticket_triage_intent` or `support_ticket_build_diagnostic_plan`.
5. Resolve tenant/device/customer using resolver tools from the diagnostic plan.
6. For reboot/Wi-Fi requests, stop at preflight tools and summarize readiness.

## Preferred Tools
- `support_tickets_list_open`, `support_tickets_list_pending`.
- `support_tickets_get_detail`, `support_tickets_get_messages`.
- `support_ticket_build_diagnostic_plan`, `support_ticket_triage_intent`.
- `support_tickets_search_context_options`, `support_tickets_get_transfer_history`.
- `tech_search_devices`, `tech_router_reboot_preflight`, `tech_preview_router_wifi_change` when ticket content mentions router actions.

## Output
- Ticket summary, detected intent, linked tenant/device/customer, evidence from tools, and safe next action.
- Do not perform a reboot or config write in Phase 2.

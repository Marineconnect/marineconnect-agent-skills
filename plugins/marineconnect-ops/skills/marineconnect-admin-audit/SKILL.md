---
name: marineconnect-admin-audit
description: Inspect MarineConnect admin and audit workflows. Use for OAuth MCP connected clients, tool audit logs, admin user search, SuperAdmin activity history, sensitive action audit, compliance approvals, account profile/AI, app release configs, tenant currency/admin pages, runtime connectivity, and permission-related evidence.
---

# MarineConnect Admin Audit

## Workflow
1. Use `mcp_get_oauth_connected_clients` for MCP/OAuth connection state.
2. Use `mcp_get_tool_audit_logs`, `admin_get_sensitive_action_audit`, and portal audit/activity tools for action traces.
3. Resolve users with `admin_search_users`; inspect profiles with `portal_account_profile_view` and `portal_account_ai_view`.
4. Inspect compliance and app release with compliance approval and app release tools.
5. Use `mcp_health_check` and `mcp_get_runtime_connectivity` for platform health.

## Output
- User/client/action, timestamp/range, audit source, authorization signal, and residual risk.

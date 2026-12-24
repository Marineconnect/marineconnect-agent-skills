---
name: marineconnect-mcp-safety
description: Apply MarineConnect MCP safety rules. Use for production MarineConnect operations, MCP QC, OAuth-connected MarineConnect sessions, SuperAdmin permission checks, read-safe Phase 2 workflows, and any request that could accidentally trigger write, reboot, cancel, opt-in, opt-out, deactivate, delete, or pricing mutation behavior.
---

# MarineConnect MCP Safety

Use this skill to prevent unsafe production operations.

## Hard Rules
- Phase 2 skills are read-safe. Do not execute write tools.
- Treat reboot, Wi-Fi update, opt-in, opt-out, cancel invoice, delete package, deactivate, reactivate, execute import, and pricing mutation as blocked unless a future write phase explicitly enables them.
- Preflight and preview tools are allowed when they do not mutate state.
- Never invent ids. Resolve ids through MCP tools.
- Do not expose secrets, bearer tokens, credentials, private keys, payment identifiers, or raw PII beyond what is needed to answer the operational question.
- If a tool returns zero rows, report that as evidence, not as a failure unless the user requested proof of data presence.

## Required Checks
- Confirm the MarineConnect MCP server is connected when tool calls fail unexpectedly. `Unauthorized` means the sign-in is missing or expired: ask the user to sign in again (in Claude Code, `/mcp`). `Forbidden` means the account may not use MarineConnect MCP: do not retry.
- Do not assume access to all groups. SuperAdmin sees every tool; Finance and Technical see only their own.
- Use `mcp_health_check` and `mcp_get_runtime_connectivity` for platform health questions.
- Use `mcp_get_oauth_connected_clients` for connected-client questions (SuperAdmin only).
- Use `mcp_get_tool_audit_logs` (SuperAdmin only) or admin audit tools for traceability questions.

## Output
- State whether the requested action is allowed in the current phase.
- Show the exact tool chain and params for any read/preflight calls.
- Separate facts from next recommendations.

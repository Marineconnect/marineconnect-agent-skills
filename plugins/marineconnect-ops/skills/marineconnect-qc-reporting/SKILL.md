---
name: marineconnect-qc-reporting
description: Create MarineConnect MCP QC evidence reports. Use when the user asks to QC tools, show prompt/tool/params/output, verify end-to-end agent behavior, run read-only smoke checks, compare expected vs actual tool routing, produce checklist evidence, or avoid blind QC for MarineConnect MCP and operations skills.
---

# MarineConnect QC Reporting

## QC Standard
Every QC result must show prompt or question, selected tool, params, result evidence, assertion, and pass/fail.

## Workflow
1. Start with protocol checks when MCP connectivity is in scope: `initialize`, `tools/list`, or `mcp_health_check`.
2. For agent behavior, run prompt -> `mcp_list_tools_by_role` discovery -> resolver -> downstream tool chain -> assertions.
3. Use only MCP read tools for standalone plugin QC. Do not assume that a private backend checkout or direct database access is available.
4. Authorized maintainers may use backend-owned QC scripts only when a separate backend checkout provides them and that repository's safety rules are in force.
5. Never request database credentials, bypass OAuth, or turn public plugin QC into a direct production database session.
6. Write or reference reports under `docs/` when a writable project is in scope, and summarize failures first.

## Output
- Summary counts, failed/skipped tools, E2E prompt chains, full tool table link, and explicit caveats for zero-row analytics results.

---
name: marineconnect-starlink-ops
description: Inspect MarineConnect Starlink operations. Use for Starlink service lines, terminals, kits, provider telemetry, service-line monitors, warning kits, devices missing subscription, command history, trace logs, provider update age, provisioning checks, Starlink monthly analytics, report rows, and Starlink support diagnostics.
---

# MarineConnect Starlink Ops

## Workflow
1. Resolve device/kit/service line with `tech_search_devices` and `tech_get_kit_detail`.
2. Inspect service-line state with `tech_list_service_line_monitors`, `tech_list_warning_kits`, `tech_list_devices_missing_subscription`.
3. Inspect commands and traces with `tech_get_service_line_command_history`, `tech_get_starlink_trace_logs`.
4. Use analytics for provider update age, telemetry, throughput, monthly analytics, and Starlink reports.
5. Use provisioning check tools as read/preflight: `starlink_provisioning_check_add_terminal`, `starlink_provisioning_check_reactivate_service_line`.

## Guardrails
- Do not opt in, opt out, reactivate, deactivate, or mutate service line state in Phase 2.
- Report provider/source gaps explicitly.

## Output
- Kit/service line/terminal, linked device, subscription context, telemetry recency, command/trace evidence, and safe next action.

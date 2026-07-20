---
name: marineconnect-router-actions
description: Handle MarineConnect router action workflows in a read-safe way. Use when the user mentions router reboot, Starlink Wi-Fi config, router action history, reboot status, reboot readiness, verifying a router after reboot, or preparing a support/operator recommendation before a write-capable phase.
---

# MarineConnect Router Actions

## Workflow
1. Resolve router/device with `tech_search_devices`.
2. Inspect detail with `tech_get_device_detail`.
3. For reboot request, call `tech_router_reboot_preflight`.
4. For Wi-Fi change request, call `tech_preview_router_wifi_change`.
5. Inspect prior actions with `tech_get_router_action_history` and `tech_get_router_reboot_status`.
6. For post-action verification, use `tech_verify_router_after_reboot` when available.

## Phase 2 Limit
- Do not call actual reboot or config mutation tools.
- Return preflight result and a clear operator handoff.

## Output
- Router identity, requested action, preflight result, blocking risks, last known telemetry/action state, and exact next operator step.

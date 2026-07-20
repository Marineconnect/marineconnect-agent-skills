---
name: marineconnect-technical-device-diagnostics
description: Diagnose MarineConnect devices, routers, kits, vessels, telemetry, connectivity, speed, throughput, data usage, provider telemetry, GPS history, stale updates, and data consistency. Use for technical operations requests about whether equipment is online, healthy, connected, fast, or reporting current data.
---

# MarineConnect Device Diagnostics

## Workflow
1. Resolve device or kit with `tech_search_devices` unless an exact `device_id` is already known.
2. Get source-of-truth detail with `tech_get_device_detail` or `tech_get_kit_detail`.
3. Prefer analytics for telemetry/time-series: `tech_get_latest_telemetry`, `tech_get_provider_telemetry_latest`, `tech_get_provider_telemetry_timeline`, `tech_get_speed_throughput`.
4. Check GPS/action history when relevant: `tech_get_router_gps_history`, `tech_get_router_action_history`.
5. Check consistency/staleness: `tech_check_data_consistency`, `tech_get_provider_update_age`.
6. Add Radius checks only when user mentions customer internet, smartbox, session, quota, or username.

## Source Priority
- DATA_ANALYTICS first for latest telemetry, speed, throughput, timeline, dashboards, and provider update age.
- CORE first for device identity, tenant/vessel/subscription state, kit context, and command history.

## Output
- Device identity, latest telemetry status, recency, speed/data findings, gaps, and next recommended check.
- Report zero rows as `no telemetry found for selected fixture/range` rather than hiding it.

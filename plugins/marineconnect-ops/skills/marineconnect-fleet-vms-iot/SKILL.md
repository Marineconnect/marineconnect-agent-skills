---
name: marineconnect-fleet-vms-iot
description: Inspect MarineConnect fleet, vessel, VMS, and IoT operations. Use for fleet list/detail, vessel list/detail, device profile, IoT device, VMS dashboard, VMS command center, VMS device detail, VMS reports, fleet map, performance reports, IoT dashboard views, and portal navigation under fleet management.
---

# MarineConnect Fleet VMS IoT

## Workflow
1. Resolve fleet/vessel/device using `portal_fleet_management_fleets_view`, `portal_fleet_management_vessels_view`, or `tech_search_devices`.
2. Inspect device and profile surfaces with `portal_fleet_management_devices_view`, `portal_fleet_management_iot_devices_view`, `portal_iot_device_view`, and device profile tools.
3. Prefer analytics for VMS dashboards/reports: `portal_fleet_management_vms_dashboard_view`, `portal_fleet_management_vms_command_center_view`, VMS report tools, fleet map tools.
4. Use CORE for exact fleet/vessel/device identity and profile state.

## Output
- Fleet/vessel/device identity, dashboard/report availability, stale/missing data signals, and next drill-down tool.

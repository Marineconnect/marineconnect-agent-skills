---
name: marineconnect-analytics-reporting
description: Use MarineConnect analytics and reporting workflows. Use for dashboard views, ClickHouse-backed DATA_ANALYTICS tools, VMS reports, fleet map, performance reports, IoT dashboards, telemetry trends, Starlink monthly analytics, provider telemetry timeline, throughput, usage reports, and questions where near-real-time analytics should be preferred over core database queries.
---

# MarineConnect Analytics Reporting

## Workflow
1. Prefer DATA_ANALYTICS tools for dashboard/report/time-series questions.
2. Resolve tenant/device/fleet/vessel ids through CORE resolvers when needed.
3. Use UTC ranges and explicit `start_date`, `end_date`, `start_month`, `end_month`, and `granularity` arguments when available.
4. Use CORE only to enrich entity identity or explain source-of-truth discrepancies.
5. When analytics returns zero rows, report the range and filters and suggest a narrower/known fixture.

## Common Tools
- `tech_get_latest_telemetry`, `tech_get_provider_telemetry_latest`, `tech_get_provider_telemetry_timeline`, `tech_get_speed_throughput`.
- `finance_list_starlink_monthly_analytics` and Starlink report portal tools.
- VMS dashboard, command center, fleet map, performance report, and IoT dashboard portal view tools.

## Output
- State source profile, filters/range, row counts, trend/summary, data gaps, and next drill-down.

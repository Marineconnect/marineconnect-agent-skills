---
name: marineconnect-radius-smartbox
description: Investigate MarineConnect Radius and Smartbox users. Use for customer internet data usage, smartbox usage by timezone, quota state, radcheck, online sessions, NAS status, usage raw/hourly, usage source comparison, usage delta worker, or kick-session preview.
---

# MarineConnect Radius Smartbox

## Workflow
1. Resolve customer/username with `portal_ict_customers_list_view` if needed.
2. Check online context with `tech_radius_list_online_sessions` and `tech_radius_get_session_detail` when a session exists.
3. Check data usage with `tech_radius_get_user_usage_raw`, `tech_radius_get_user_usage_hourly`, or `tech_smartbox_get_user_data_usage`.
4. Check quota and enforcement with `tech_radius_get_user_quota_state`, `tech_radius_check_radcheck_state`, and `tech_radius_compare_usage_sources`.
5. Check NAS/worker state with `tech_radius_list_nas`, `tech_radius_get_nas_detail`, `tech_radius_check_nas_status`, `tech_radius_get_usage_delta_worker_state`.
6. Use `tech_radius_preview_kick_session` only as preview; do not kick sessions in Phase 2.

## Timezone Rule
- Use UTC by default.
- Only pass timezone for `tech_smartbox_get_user_data_usage` or equivalent user smartbox usage tools when the user asks usage by local day/month.

## Output
- Username/customer, online state, usage, quota, radcheck, discrepancies, and safe next action.

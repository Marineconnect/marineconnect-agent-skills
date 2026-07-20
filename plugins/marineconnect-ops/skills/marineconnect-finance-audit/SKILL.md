---
name: marineconnect-finance-audit
description: Audit MarineConnect finance state. Use for pricing mismatches, wrong tenant prices, currency conversion/rates, marketplace price issues, tenant debt anomalies, invoice/payment inconsistency, quote validation, Starlink usage billing review, and finance evidence reports.
---

# MarineConnect Finance Audit

## Workflow
1. Resolve tenant/device/plan/invoice/pricing ids.
2. Compare global plan, tenant pricing, device/vessel pricing, and invoice/payment state.
3. Use `finance_audit_pricing_mismatches` for mismatch checks.
4. Use `finance_list_currency_rates` and `finance_convert_currency` for currency issues.
5. Use Starlink usage summary/rows tools when billing depends on Starlink usage.
6. Cross-check invoice and payment state through `marineconnect-invoice-payment` workflow when needed.

## Output
- Issue statement, expected vs actual price/source, affected tenant/device/invoice, confidence, and recommended correction path without performing the correction.

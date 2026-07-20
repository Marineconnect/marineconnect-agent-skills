---
name: marineconnect-invoice-payment
description: Inspect MarineConnect invoice and payment state. Use for invoice list/detail, invoice dashboard, tenant debt, payment transactions, payment order status, pending QR, batch checkout status, fleet payment checkout, portal payment result, invoice by id, and payment reconciliation questions.
---

# MarineConnect Invoice Payment

## Workflow
1. Resolve tenant/customer/invoice/payment order first.
2. Inspect invoices with `finance_list_invoices`, `finance_get_invoice_detail`, `portal_payment_invoice_by_id_view`.
3. Inspect payment state with `finance_get_payment_order_status`, `finance_list_payment_transactions`, `fleet_payment_get_checkout_status`, `portal_payment_result_view`.
4. Inspect QR/batch status with `finance_check_pending_payment_qr`, `finance_invoice_get_batch_checkout_status`, `finance_invoice_check_batch_pending_qr`.
5. Inspect aggregate financial state with `finance_get_invoice_dashboard_summary` and `finance_get_tenant_debt_overview`.

## Guardrails
- Do not cancel invoices, mark paid, transfer payment, issue refund, or mutate payment records in Phase 2.

## Output
- Invoice/payment timeline, status discrepancy, source rows/counts, and suggested read-safe follow-up.

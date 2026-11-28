# API Documentation

All endpoints return `{ success, data }` or `{ success:false, error:{code,message} }`. D1 endpoints include product CRUD, dashboard, catalog lookup, stock adjust/transfer, purchases, sales, orders, alerts, transactions and audit logs. Pagination is used for product listings.

Duplicate purchase/sale requests use `idempotency_key`. Stock operations reject negative quantities and insufficient available stock.

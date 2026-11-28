# Project Overview
INVENTRA demonstrates practical data structures in an inventory product. It is built around a C11 engine, a React command-center interface, and a Cloudflare Hono/D1 API. Sample electronics inventory is explicitly demo data.

## Core modules
Dashboard, inventory, purchasing, sales, billing, customers, suppliers, warehouses, alerts, reports, and the engineering lab.

## Engineering principle
Database records are authoritative for committed business state. C structures provide indexing and algorithmic operations. Backend operations validate quantities and use idempotency keys to avoid duplicate transactions.

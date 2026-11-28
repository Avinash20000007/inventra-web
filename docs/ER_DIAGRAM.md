# Entity Relationship Diagram

```mermaid
erDiagram
USERS ||--|| ROLES : has
PRODUCTS }o--|| CATEGORIES : classified_as
PRODUCTS }o--|| SUPPLIERS : supplied_by
PRODUCTS }o--|| WAREHouses : stored_in
PURCHASES ||--|{ PURCHASE_ITEMS : contains
SALES ||--|{ SALE_ITEMS : contains
ORDERS ||--|{ ORDER_ITEMS : contains
SALES ||--|| INVOICES : generates
INVOICES ||--|{ PAYMENTS : receives
WAREHOUSES ||--|{ WAREHOUSE_STOCK : holds
```

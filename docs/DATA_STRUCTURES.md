# Data Structures

- Dynamic array: product collections, O(1) amortized append.
- Linked list: inventory transaction histories, O(1) front insertion.
- Stack: compensating undo/redo operations.
- Queue: FIFO customer orders.
- Circular queue: fixed-size dispatch scheduling.
- Open-addressing hash table: SKU lookup with linear probing.
- BST/AVL: ordered and balanced product indexes.
- Min/max heaps: reorder priority and sales ranking.
- Graph: warehouse/supplier connectivity and weighted routing.
- Trie: name-prefix autocomplete.
- Sorting/searching: measured product ordering and lookup comparisons.

Implementations are in `ds-engine/*.c`; public integration is declared in `engine.h`.

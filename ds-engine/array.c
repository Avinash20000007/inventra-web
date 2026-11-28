#include "engine.h"
#include <stdlib.h>
#include <string.h>

typedef struct { Product* items; size_t size; size_t capacity; } ProductArray;
static ProductArray g_array;

int array_reserve(size_t capacity) {
    if (capacity <= g_array.capacity) return ENGINE_OK;
    Product* next = (Product*)realloc(g_array.items, capacity * sizeof(Product));
    if (!next) return ENGINE_ERR_NO_MEMORY;
    g_array.items = next; g_array.capacity = capacity; return ENGINE_OK;
}
void array_init(void) { g_array.items = NULL; g_array.size = 0; g_array.capacity = 0; }
void array_free(void) { free(g_array.items); g_array.items = NULL; g_array.size = g_array.capacity = 0; }
size_t array_count(void) { return g_array.size; }
Product* array_get(size_t index) { return index < g_array.size ? &g_array.items[index] : NULL; }
int array_insert(Product p) {
    if (g_array.size == g_array.capacity) {
        size_t next = g_array.capacity ? g_array.capacity * 2 : 16;
        int rc = array_reserve(next); if (rc != ENGINE_OK) return rc;
    }
    g_array.items[g_array.size++] = p; return ENGINE_OK;
}
int array_update(size_t index, Product p) { if (index >= g_array.size) return ENGINE_ERR_NOT_FOUND; g_array.items[index] = p; return ENGINE_OK; }
int array_delete(size_t index) { if (index >= g_array.size) return ENGINE_ERR_NOT_FOUND; memmove(&g_array.items[index], &g_array.items[index+1], (g_array.size-index-1)*sizeof(Product)); g_array.size--; return ENGINE_OK; }

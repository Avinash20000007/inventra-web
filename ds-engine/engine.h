#ifndef ENGINE_H
#define ENGINE_H
#include "product.h"
#include <stddef.h>
#include <stdint.h>

#define ENGINE_OK 0
#define ENGINE_ERR_INVALID -1
#define ENGINE_ERR_NOT_FOUND -2
#define ENGINE_ERR_NO_MEMORY -3
#define ENGINE_ERR_DUPLICATE -4

typedef struct { uint32_t comparisons; uint32_t moves; uint32_t rotations; uint32_t collisions; uint32_t nodesVisited; int64_t elapsedNs; } EngineStats;
void engine_init(void);
void engine_free(void);
int engine_import(const Product* products, size_t count);
int engine_insert(Product product);
int engine_update(Product product);
int engine_delete(int32_t id);
int engine_search_sku(const char* sku, Product* out);
int engine_sort_name(int ascending);
int engine_sort_quantity(int ascending);
int engine_linear_search(const char* sku);
int engine_binary_search(const char* sku);
size_t engine_count(void);
size_t engine_get_all(Product* out, size_t max);
EngineStats engine_last_stats(void);
const char* engine_error_text(int code);
#endif

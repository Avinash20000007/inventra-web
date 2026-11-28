#include "engine.h"
#include <stdlib.h>
#include <string.h>

#define HASH_CAPACITY 128
static unsigned g_hash_capacity;
static Product* g_table;
static uint8_t* g_used;
static uint32_t g_collisions;

static uint64_t hash_key(const char* key) { uint64_t h=1469598103934665603ULL; for (; *key; ++key) h=(h^(unsigned char)*key)*1099511628211ULL; return h; }
void hash_init(void) { g_hash_capacity=HASH_CAPACITY; g_table=(Product*)calloc(g_hash_capacity,sizeof(Product)); g_used=(uint8_t*)calloc(g_hash_capacity,1); g_collisions=0; }
void hash_free(void) { free(g_table); free(g_used); g_table=NULL; g_used=NULL; }
uint32_t hash_collisions(void) { return g_collisions; }
int hash_insert(Product p) { if (!g_table) hash_init(); uint64_t h=hash_key(p.sku)%g_hash_capacity; for (uint32_t i=0;i<g_hash_capacity;i++) { uint32_t pos=(uint32_t)((h+i)%g_hash_capacity); if (!g_used[pos]) { g_used[pos]=1; g_table[pos]=p; return ENGINE_OK; } if (i) g_collisions++; if (strcmp(g_table[pos].sku,p.sku)==0) return ENGINE_ERR_DUPLICATE; } return ENGINE_ERR_NO_MEMORY; }
int hash_search(const char* sku, Product* out) { if (!g_table||!sku||!out) return ENGINE_ERR_INVALID; uint64_t h=hash_key(sku)%g_hash_capacity; for (uint32_t i=0;i<g_hash_capacity;i++){uint32_t pos=(uint32_t)((h+i)%g_hash_capacity); if(!g_used[pos]) break; if(strcmp(g_table[pos].sku,sku)==0){*out=g_table[pos];return ENGINE_OK;} } return ENGINE_ERR_NOT_FOUND; }

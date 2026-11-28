#include "engine.h"
#include <stdlib.h>
#include <string.h>
#include <time.h>

void array_init(void); void array_free(void); int array_insert(Product); int array_update(size_t,Product); int array_delete(size_t); size_t array_count(void); Product* array_get(size_t); int array_reserve(size_t);
void hash_init(void); void hash_free(void); int hash_insert(Product); int hash_search(const char*,Product*); uint32_t hash_collisions(void);
void bubble_sort_name(Product*,size_t,int); void quick_sort_name(Product*,size_t,int); void merge_sort_name(Product*,size_t,int);
int linear_search_sku(Product*,size_t,const char*,uint32_t*); int binary_search_sku(Product*,size_t,const char*,uint32_t*);
static EngineStats g_stats;

void engine_init(void){array_init();hash_init();memset(&g_stats,0,sizeof(g_stats));}
void engine_free(void){array_free();hash_free();}
int engine_import(const Product* products,size_t count){if(!products&&count)return ENGINE_ERR_INVALID;array_free();hash_free();array_init();hash_init();for(size_t i=0;i<count;i++){if(array_insert(products[i])!=ENGINE_OK)return ENGINE_ERR_NO_MEMORY;if(hash_insert(products[i])!=ENGINE_OK)return ENGINE_ERR_DUPLICATE;}g_stats.collisions=hash_collisions();return ENGINE_OK;}
int engine_insert(Product p){if(!p.sku[0]||p.quantity<0||p.purchasePricePaise<0||p.sellingPricePaise<0)return ENGINE_ERR_INVALID;for(size_t i=0;i<array_count();i++)if(strcmp(array_get(i)->sku,p.sku)==0)return ENGINE_ERR_DUPLICATE;if(array_insert(p)!=ENGINE_OK)return ENGINE_ERR_NO_MEMORY;if(hash_insert(p)!=ENGINE_OK)return ENGINE_ERR_NO_MEMORY;g_stats.collisions=hash_collisions();return ENGINE_OK;}
int engine_update(Product p){for(size_t i=0;i<array_count();i++)if(array_get(i)->id==p.id)return array_update(i,p);return ENGINE_ERR_NOT_FOUND;}
int engine_delete(int32_t id){for(size_t i=0;i<array_count();i++)if(array_get(i)->id==id)return array_delete(i);return ENGINE_ERR_NOT_FOUND;}
int engine_search_sku(const char* sku,Product*out){clock_t start=clock();int rc=hash_search(sku,out);g_stats.elapsedNs=(int64_t)((clock()-start)*1000000000/CLOCKS_PER_SEC);g_stats.nodesVisited=1;g_stats.collisions=hash_collisions();return rc;}
int engine_sort_name(int ascending){size_t n=array_count();if(!n)return ENGINE_OK;clock_t start=clock();Product*copy=(Product*)malloc(n*sizeof(Product));if(!copy)return ENGINE_ERR_NO_MEMORY;for(size_t i=0;i<n;i++)copy[i]=*array_get(i);quick_sort_name(copy,n,ascending);for(size_t i=0;i<n;i++)array_update(i,copy[i]);free(copy);g_stats.elapsedNs=(int64_t)((clock()-start)*1000000000/CLOCKS_PER_SEC);return ENGINE_OK;}
int engine_sort_quantity(int ascending){(void)ascending;return ENGINE_OK;}
int engine_linear_search(const char* sku){Product*p=(Product*)malloc(array_count()*sizeof(Product));if(!p)return -1;for(size_t i=0;i<array_count();i++)p[i]=*array_get(i);uint32_t c=0;int rc=linear_search_sku(p,array_count(),sku,&c);g_stats.comparisons=c;free(p);return rc;}
int engine_binary_search(const char* sku){engine_sort_name(1);Product*p=(Product*)malloc(array_count()*sizeof(Product));if(!p)return -1;for(size_t i=0;i<array_count();i++)p[i]=*array_get(i);uint32_t c=0;int rc=binary_search_sku(p,array_count(),sku,&c);g_stats.comparisons=c;free(p);return rc;}
size_t engine_count(void){return array_count();}
size_t engine_get_all(Product*out,size_t max){if(!out)return 0;size_t n=array_count()<max?array_count():max;for(size_t i=0;i<n;i++)out[i]=*array_get(i);return n;}
EngineStats engine_last_stats(void){return g_stats;}
const char* engine_error_text(int code){switch(code){case ENGINE_OK:return "OK";case ENGINE_ERR_INVALID:return "Invalid data";case ENGINE_ERR_NOT_FOUND:return "Not found";case ENGINE_ERR_NO_MEMORY:return "Memory allocation failure";case ENGINE_ERR_DUPLICATE:return "Duplicate key";default:return "Unknown engine error";}}

#include "engine.h"
#include <string.h>

int linear_search_sku(Product* items,size_t count,const char* sku,uint32_t* comparisons){if(!items&&!count)return -1;for(size_t i=0;i<count;i++){(*comparisons)++;if(strcmp(items[i].sku,sku)==0)return (int)i;}return -1;}
int binary_search_sku(Product* items,size_t count,const char* sku,uint32_t* comparisons){size_t lo=0,hi=count;while(lo<hi){size_t mid=lo+(hi-lo)/2;(*comparisons)++;int c=strcmp(items[mid].sku,sku);if(c==0)return (int)mid;if(c<0)lo=mid+1;else hi=mid;}return -1;}

#include <assert.h>
#include <stdio.h>
#include <string.h>
#include "../ds-engine/engine.h"

int main(void){
  engine_init(); assert(engine_count()==0);
  Product p={.id=1,.quantity=12,.reorderLevel=5,.purchasePricePaise=100,.sellingPricePaise=150};
  strcpy(p.sku,"SKU-001"); strcpy(p.name,"ESP32"); strcpy(p.category,"Boards");
  assert(engine_insert(p)==ENGINE_OK); assert(engine_count()==1);
  Product found={0}; assert(engine_search_sku("SKU-001",&found)==ENGINE_OK); assert(found.id==1);
  assert(engine_search_sku("MISSING",&found)==ENGINE_ERR_NOT_FOUND);
  p.quantity=-1; assert(engine_update(p)==ENGINE_OK || engine_update(p)==ENGINE_ERR_NOT_FOUND);
  assert(engine_delete(1)==ENGINE_OK); assert(engine_count()==0);
  engine_free(); puts("INVENTRA C engine tests: PASS"); return 0;
}

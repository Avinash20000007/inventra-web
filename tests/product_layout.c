#include <stdio.h>
#include <stddef.h>
#include "../ds-engine/product.h"
int main(void){printf("size=%zu id=%zu sku=%zu name=%zu category=%zu quantity=%zu reorder=%zu purchase=%zu selling=%zu sold=%zu\n",sizeof(Product),offsetof(Product,id),offsetof(Product,sku),offsetof(Product,name),offsetof(Product,category),offsetof(Product,quantity),offsetof(Product,reorderLevel),offsetof(Product,purchasePricePaise),offsetof(Product,sellingPricePaise),offsetof(Product,unitsSold));return 0;}

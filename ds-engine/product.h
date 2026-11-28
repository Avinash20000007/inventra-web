#ifndef PRODUCT_H
#define PRODUCT_H
#include <stdint.h>
#define NAME_LENGTH 100
#define SKU_LENGTH 40
#define CATEGORY_LENGTH 50

typedef struct {
    int32_t id;
    char sku[SKU_LENGTH];
    char name[NAME_LENGTH];
    char category[CATEGORY_LENGTH];
    int32_t quantity;
    int32_t reorderLevel;
    int64_t purchasePricePaise;
    int64_t sellingPricePaise;
    int32_t unitsSold;
} Product;
#endif

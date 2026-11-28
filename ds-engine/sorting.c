#include "engine.h"
#include <stdlib.h>
#include <string.h>

static void swap_p(Product*a,Product*b){Product t=*a;*a=*b;*b=t;}
static int less_name(Product*a,Product*b,int asc){int c=strcmp(a->name,b->name);return asc?c<0:c>0;}
void bubble_sort_name(Product*a,size_t n,int asc){for(size_t i=0;i<n;i++)for(size_t j=0;j+1<n-i;j++)if(less_name(&a[j+1],&a[j],asc)){swap_p(&a[j],&a[j+1]);}}
void quick_sort_name(Product*a,size_t n,int asc){if(n<2)return;size_t pivot=n/2;swap_p(&a[pivot],&a[n-1]);size_t i=0;for(size_t j=0;j<n-1;j++)if(less_name(&a[j],&a[n-1],asc)){swap_p(&a[i++],&a[j]);}swap_p(&a[i],&a[n-1]);quick_sort_name(a,i,asc);quick_sort_name(a+i+1,n-i-1,asc);}
void merge_sort_name(Product*a,size_t n,int asc){if(n<2)return;size_t m=n/2;merge_sort_name(a,m,asc);merge_sort_name(a+m,n-m,asc);Product*tmp=(Product*)malloc(n*sizeof(Product));if(!tmp)return;size_t i=0,j=m,k=0;while(i<m&&j<n){if(less_name(&a[i],&a[j],asc)||(!less_name(&a[j],&a[i],asc)&&!less_name(&a[i],&a[j],asc))){tmp[k++]=a[i++];}else tmp[k++]=a[j++];}while(i<m)tmp[k++]=a[i++];while(j<n)tmp[k++]=a[j++];memcpy(a,tmp,n*sizeof(Product));free(tmp);}

#include <stdlib.h>
#include <stdint.h>
typedef struct TransactionNode { int64_t transactionId; char payload[128]; struct TransactionNode* next; } TransactionNode;
static TransactionNode* transaction_head;
TransactionNode* transaction_insert_front(int64_t id,const char* payload){TransactionNode*n=(TransactionNode*)malloc(sizeof(*n));if(!n)return NULL;n->transactionId=id;n->next=transaction_head;transaction_head=n;return n;}
TransactionNode* transaction_search(int64_t id){TransactionNode*n=transaction_head;while(n){if(n->transactionId==id)return n;n=n->next;}return NULL;}
int transaction_delete(int64_t id){TransactionNode**p=&transaction_head;while(*p){if((*p)->transactionId==id){TransactionNode*x=*p;*p=x->next;free(x);return 1;}p=&(*p)->next;}return 0;}
void transaction_clear(void){while(transaction_head){TransactionNode*n=transaction_head;transaction_head=n->next;free(n);}}

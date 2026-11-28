#include <stdlib.h>
#include <stdbool.h>
#define TRIE_ALPHABET 36
typedef struct TrieNode {struct TrieNode*children[TRIE_ALPHABET];bool terminal;} TrieNode;
static int trie_index(char c){if(c>='a'&&c<='z')return c-'a';if(c>='A'&&c<='Z')return c-'A';if(c>='0'&&c<='9')return 26+c-'0';return -1;}TrieNode*trie_create(void){return (TrieNode*)calloc(1,sizeof(TrieNode));}int trie_insert(TrieNode*r,const char*s){if(!r||!s)return 0;for(;*s;s++){int i=trie_index(*s);if(i<0)continue;if(!r->children[i])r->children[i]=trie_create();if(!r->children[i])return 0;r=r->children[i];}r->terminal=true;return 1;}bool trie_search(TrieNode*r,const char*s){if(!r||!s)return false;for(;*s;s++){int i=trie_index(*s);if(i<0||!r->children[i])return false;r=r->children[i];}return r->terminal;}void trie_free(TrieNode*r){if(!r)return;for(int i=0;i<TRIE_ALPHABET;i++)trie_free(r->children[i]);free(r);}

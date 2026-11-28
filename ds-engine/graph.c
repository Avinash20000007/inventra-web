#include <stdlib.h>
#include <stdint.h>
typedef struct Edge { int vertex;uint32_t weight;struct Edge*next; } Edge;
typedef struct { Edge**adj;size_t count; } WeightedGraph;
WeightedGraph*graph_create(size_t count){WeightedGraph*g=(WeightedGraph*)calloc(1,sizeof(*g));if(!g)return NULL;g->adj=(Edge**)calloc(count,sizeof(Edge*));if(!g->adj){free(g);return NULL;}g->count=count;return g;}int graph_add_edge(WeightedGraph*g,int u,int v,uint32_t w){if(!g||u<0||v<0||(size_t)u>=g->count||(size_t)v>=g->count)return 0;Edge*a=(Edge*)malloc(sizeof(*a));if(!a)return 0;a->vertex=v;a->weight=w;a->next=g->adj[u];g->adj[u]=a;Edge*b=(Edge*)malloc(sizeof(*b));if(!b){free(a);return 0;}b->vertex=u;b->weight=w;b->next=g->adj[v];g->adj[v]=b;return 1;}void graph_free(WeightedGraph*g){if(!g)return;for(size_t i=0;i<g->count;i++){Edge*n=g->adj[i];while(n){Edge*x=n;n=n->next;free(x);}}free(g->adj);free(g);}

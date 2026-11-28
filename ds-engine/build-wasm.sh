#!/usr/bin/env bash
set -euo pipefail
SOURCES="array.c linkedlist.c stack.c queue.c circularqueue.c hashing.c bst.c avl.c heap.c graph.c trie.c sorting.c searching.c engine.c"
emcc -std=c11 -O3 -s WASM=1 -s ENVIRONMENT='web,worker' -s ALLOW_MEMORY_GROWTH=1 -s EXPORTED_RUNTIME_METHODS='["ccall","cwrap","HEAP32","HEAP64"]' -s EXPORTED_FUNCTIONS='["_malloc","_free","_engine_init","_engine_import","_engine_search_sku","_engine_sort_name","_engine_count","_engine_get_all","_engine_insert"]' $SOURCES -o ../frontend/public/wasm/inventra.js

$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$env:EMSDK='C:\emsdk'
$env:EMSDK_PYTHON='C:\emsdk\python\3.13.3_64bit\python.exe'
$env:EMSDK_NODE='C:\emsdk\node\24.19.0_64bit\node.exe'
$env:PATH="C:\emsdk;C:\emsdk\upstream\emscripten;C:\emsdk\node\24.19.0_64bit;C:\emsdk\python\3.13.3_64bit;$env:PATH"
New-Item -ItemType Directory -Force ../frontend/public/wasm | Out-Null
$exported='["_malloc","_free","_engine_init","_engine_import","_engine_search_sku","_engine_insert","_engine_update","_engine_delete","_engine_sort_name","_engine_count","_engine_get_all","_engine_linear_search","_engine_binary_search","_engine_last_stats","_engine_error_text"]'
$runtime='["HEAP32","HEAP64","HEAPU8"]'
$sources=@('array.c','linkedlist.c','stack.c','queue.c','circularqueue.c','hashing.c','bst.c','avl.c','heap.c','graph.c','trie.c','sorting.c','searching.c','engine.c')
& 'C:\emsdk\upstream\emscripten\emcc.exe' -std=c11 -O3 @sources -I. '-sENVIRONMENT=web,worker' '-sALLOW_MEMORY_GROWTH=1' '-sMODULARIZE=1' '-sEXPORT_NAME=createInventraEngine' "-sEXPORTED_RUNTIME_METHODS=$runtime" "-sEXPORTED_FUNCTIONS=$exported" '-o' '../frontend/public/wasm/inventra.js'

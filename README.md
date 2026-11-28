# INVENTRA
**Intelligence in Every Stock.**

INVENTRA is a full-stack inventory engineering application with a React command-center UI, C11 data-structure engine, Cloudflare D1/Hono API, and local demo authentication mode.

## Requirements
- Node.js 20+
- npm 11+
- GCC or Clang for native C tests (optional on Windows until installed)
- Emscripten SDK for production WebAssembly builds
- Cloudflare Wrangler

## Local setup
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal.

## Backend local development
```bash
cd backend
npm install
npm run migrate
npm run dev
```
The API runs through Wrangler local mode. Local demo mode is enabled without Firebase credentials.

## Frontend build
```bash
cd frontend
npm run build
```

## Native C engine tests
Windows requires a GCC-capable environment such as MSYS2 or LLVM. Once `gcc` is available:
```bash
cd ds-engine
make test
```

## WebAssembly build
Install Emscripten and activate `emsdk_env`. Then:
```bash
cd ds-engine
bash build-wasm.sh
```

## Cloudflare deployment
```bash
cd backend
npx wrangler d1 create inventra
npx wrangler d1 migrations apply inventra
npm run deploy
```
Deploy the `frontend/dist` directory as Cloudflare Pages.

## Important implementation state
- The React UI, local sample inventory, dashboard calculations, routing, theme switch, command palette and live trace inspector are implemented.
- The C engine contains array, linked-list, stack, queue, circular queue, hash table, BST, AVL, heap, graph, trie, sorting and searching implementations with native test coverage.
- The Hono/D1 backend includes migrations, seed data, CRUD, stock adjustment, transfer, purchase, sale and order APIs with idempotency and stock checks.
- Browser-side lookup integration is provided as a measured TypeScript adapter; production WASM integration requires an activated Emscripten toolchain.
- Firebase credentials are intentionally not required for local demo mode.

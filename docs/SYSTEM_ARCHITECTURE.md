# System Architecture

React/Vite is the presentation layer. The C11 engine owns data structures and algorithmic operations and can be compiled to WebAssembly. Cloudflare Hono exposes REST endpoints over D1. D1 is authoritative for durable inventory records.

```mermaid
flowchart LR
UI[React UI] --> API[Hono REST API]
UI --> WASM[C Engine / WebAssembly]
API --> D1[(Cloudflare D1)]
WASM --> Trace[Measured operation traces]
```

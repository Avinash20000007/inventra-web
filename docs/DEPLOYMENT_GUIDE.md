# Deployment Guide

1. Create a Cloudflare D1 database.
2. Replace the placeholder database ID in `backend/wrangler.jsonc`.
3. Apply migrations with Wrangler.
4. Deploy the Hono Worker.
5. Build the frontend and deploy `frontend/dist` to Cloudflare Pages.
6. Set `VITE_API_BASE_URL` to the Worker origin.
7. Configure Firebase server credentials only for production authentication.

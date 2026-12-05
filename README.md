# CHETANA — Kannada Catholic Church Media Library

This branch contains the Next.js rebuild. The original Streamlit app remains on `main` and is preserved on `streamlit-backup-2026-12-05`.

## Stack
- Next.js website and installable-PWA foundation
- Cloudflare R2 object storage
- Vercel hosting
- Owner-only upload/delete; visitors can browse, play and download

## Local setup
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Run `npm install`.
4. Run `npm run dev` and open http://localhost:3000.

## Cloudflare R2
Create an R2 bucket named `chetana-media` (or set `R2_BUCKET_NAME`). Create an API token with Object Read & Write scoped to this bucket. Configure bucket CORS for the deployed domain and localhost:
- Allowed methods: GET, PUT, HEAD
- Allowed headers: Content-Type
- Expose headers: ETag
- Max age: 3600

## Deploy
Import this repository in Vercel and select the `nextjs-rebuild` branch. Add the variables from `.env.example` in Vercel project settings, then deploy.

Media access requires valid R2 credentials and bucket setup. Provider free-tier quotas can change and are not guaranteed permanently.
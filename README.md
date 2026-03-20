# ClearCasa Frontend (Demo)

This is a demo Next.js frontend for **ClearCasa**, a smart real estate aggregator for Aveiro.

## What’s included

- `pages/index.js`: Dashboard with **dummy master listings**.
- `pages/listings/[id].js`: Master listing details page (dummy data).
- `components/Header.js` and `components/ListingCard.js`: Reusable UI components.
- `public/demo-images/`: Placeholder images.
- TailwindCSS styling.

## Local setup

1. Install dependencies
   - `npm install`
2. Run the dev server
   - `npm run dev`
3. Configure backend URL (optional for demo)
   - Edit `/.env.local` (already scaffolded) with:
     - `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`

## Notes

- The UI currently uses dummy data so you can iterate quickly.
- Later, we can switch the pages to fetch `/master-listings` and `/listings` from the FastAPI backend.

## Deploy with AWS Amplify

1. Push `frontend/` to GitHub.
2. In AWS Amplify Hosting:
   - Create app -> connect GitHub repository.
   - Select branch (for example `main`).
   - Amplify will use `amplify.yml` from this folder.
3. Add environment variable in Amplify:
   - `NEXT_PUBLIC_BACKEND_URL=https://<your-backend-domain>`
4. Deploy.

Backend note:
- In backend env, set `CORS_ORIGINS` to include your Amplify domain
  (for example `https://main.<app-id>.amplifyapp.com`).
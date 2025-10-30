# Offistable Frontend (Next.js Pages Router)

This is a starter Next.js project scaffold (Pages Router) configured for:
- TailwindCSS (setup files included)
- shadcn/ui compatible component folders (placeholders)
- Server-side rendering via `getServerSideProps` to fetch dynamic content from your backend (https://demo.offistable.com)

## Quick start

1. Extract the ZIP
2. `cd offistable-frontend`
3. `npm install`
4. Copy `.env.example` -> `.env.local` and set `NEXT_PUBLIC_API_BASE`
5. `npm run dev` to start local dev server

## Notes
- The project is configured to fetch dynamic content from `NEXT_PUBLIC_API_BASE`.
- shadcn/ui components are not installed by default; they are scaffolded as placeholders (components/ui/*).
- If your backend requires authentication later, add tokens to `lib/api.js` or use server-side env secrets.

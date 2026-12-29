# Portfolio (Next.js + TypeScript)

Put this folder next to the old `frontend` folder (inside `my-portfolio`), then:

    npm install
    copy .env.example .env.local
    npm run dev          # http://localhost:3000

The first run copies images, the CV and stylesheets from `../frontend` into `public/`.
Commit `public/documents` and `public/styles` along with the code.

## Vercel
Set Root Directory to this folder, Framework to Next.js, and add:
`NEXT_PUBLIC_BACKEND_URL` (Railway backend URL), `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`.
On the backend, `ALLOWED_ORIGINS` must include the site address.

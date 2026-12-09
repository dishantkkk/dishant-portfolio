# Dishant Kushwaha – Portfolio

Next.js 14 (App Router), Tailwind CSS, Framer Motion.

## Run locally
    npm install
    npm run dev

## Edit content
Everything lives in `lib/data.js`: experience, projects, skills, certifications and blog posts.

## Resume button
Put your latest PDF at `public/resume.pdf` and set `hasResume: true` in `lib/data.js`.

## Contact form
Create a free key at resend.com, then set `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`) in Vercel → Project → Settings → Environment Variables.

## Deploy
Push to GitHub, import the repo on vercel.com, and deploy. Every push redeploys automatically.

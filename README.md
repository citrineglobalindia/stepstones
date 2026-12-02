# StepStones Solutions — website

Source for **[stepstones.in](https://stepstones.in)**: Software · Digital Marketing · Real Growth.

Built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and Lenis. Hosted on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run build
vercel deploy --prod
```

## Content

- Most page copy (services, case studies, blog list, jobs, FAQs) lives in `src/data.ts`.
- Team, testimonials and homepage stats are edited at **/admin** and stored in Supabase; see `supabase/README.md`. The `*_FALLBACK` arrays in `src/data.ts` are shown if the database can't be reached.
- Brand assets (logo variants, favicon, share image) are in `public/brand/`, cut from `brand/logo-original.png`.

This is the CTRL® agency website, a [Next.js](https://nextjs.org) project.

The public site includes product showcases for CTRL® Quotes (`/ctrl-quotes`) and Agenda Easy (`/agenda-easy`). Agenda Easy is CTRL's online booking web app for salons, barbers, studios and other appointment-based businesses; the live product is [agendaeasy.it](https://agendaeasy.it). The old project URL `/projects/webapps/agenda-easy` still opens the same showcase.

The Agenda Easy page uses sharp device screenshots, a 3D product scene, a scroll-driven "Come funziona" sequence, and a local Italian explainer (`/images/agenda-easy/explainer.mp4`): a 60-second product presentation at 1920×1080 and 60fps, with real app screens, cursor clicks, voice-over, and no captions.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment

Copy `.env.example` when you need the optional integrations. The public site still builds if they are empty.

Google reviews on the home hero use Places API (New) Place Details (`rating`, `userRatingCount`, `reviews`, `googleMapsUri`). Set both variables on Vercel, then redeploy:

- `GOOGLE_PLACES_API_KEY`
- `GOOGLE_PLACE_ID` (the Place ID only, for example `ChIJ...`)

The existing daily cron (`/api/purge`) refreshes them at most once a day and keeps the last good response in the database. A failed call does not clear the page. Place Details returns at most five reviews. Without the variables, or when none of those reviews have text, the strip is omitted.

`GOOGLE_REVIEWS_FIXTURE=1` shows clearly marked sample cards for local layout checks. It is ignored when `NODE_ENV` is `production`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Ackroyd Motors: Astro garage website template

A car repair garage website with services and price ranges, a book a service form, guarantee terms, hours with an open-now line and sample reviews. Static, fast, and no server needed.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-auto-repair)

## What's included

- Home page with a sample work order drawn in code, how the garage works, typical prices, the guarantee, sample reviews, hours and amenities
- Open now: "Open now until 6 pm" or "Closed, opens tomorrow at 7:30 am", worked out in the visitor's browser from the hours and time zone in the data file
- Services and prices page grouped by system (brakes, servicing and MOT, tyres and alignment, diagnostics, air conditioning, suspension and steering, electrical), each job with a code, a typical time and a price range, and a Book link
- Book a service form: contact details, year, make, model and mileage, the services to do, what you've noticed, preferred drop-off date and time, wait or leave, and the shuttle. A Book link from the services page ticks that service
- Warranty page (sample terms), reviews page (sample reviews, clearly marked) and an about and hours page with the team
- AutoRepair structured data (schema.org) with opening hours, Open Graph tags, sitemap, robots.txt, favicon and a 404 page
- Responsive down to 360px, keyboard friendly, reduced motion respected

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview
```

## Make it yours

- **Content:** everything is in `src/data/site.ts`: the garage's name, address, phone, email, time zone, labour rate, hours, services with codes, times and prices, the work order in the hero, warranty terms, team, amenities and reviews. The warranty terms and reviews are samples; replace them with your own.
- **Booking form:** set `PUBLIC_FORM_ENDPOINT` to a form endpoint from Formspree, Basin, a Supabase function or similar. The form sends `name`, `phone`, `email`, `year`, `make`, `model`, `mileage`, `services` (one entry per ticked service), `concern`, `date`, `time`, `wait` and `shuttle` as form data. With no endpoint set, the form shows a short note and opens the visitor's email app addressed to the email in `src/data/site.ts`.
- **Site address:** set `SITE_URL` (for example `https://www.kesslerautoworks.com`) so the sitemap, canonical links and social previews use your domain.
- **Colours and fonts:** colours are CSS variables at the top of `src/styles/global.css`. Fonts are Chivo and Chivo Mono (job codes, prices, hours), self-hosted with Fontsource and imported in `src/layouts/Base.astro`.
- **Social preview image:** replace `public/og.png` (1200 x 630).

Environment variables are read at build time. Locally, put them in `.env` (see `.env.example`):

```bash
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-id
SITE_URL=https://www.kesslerautoworks.com
```

## Deploy

Click the Deploy button above, or push your own copy to GitHub and connect it in the Cloudzyro console. Add the environment variables in your site's settings. The build command is `pnpm build` and the output folder is `dist/`, a plain static site.

## Stack

- Astro 7 (static output)
- @astrojs/sitemap
- Fontsource (Chivo, Chivo Mono)
- TypeScript, plain CSS

MIT licensed. See [LICENSE](./LICENSE).

# BCM Tamil Media

Tamil community news and classifieds site for British Columbia.
Next.js 15 (App Router) · Sanity v4 CMS · Tailwind CSS 3.

## Run it
1. `npm install`
2. `npx sanity@latest init --env` (or create a project at sanity.io/manage), then fill `.env.local` from `.env.example`
3. `npm run dev` → site at `/`, admin at `/studio`

Without a project ID the site shows built-in Tamil demo content (a yellow banner says so). The studio page explains what is missing instead of crashing.

## Pages
| Route | Content (Sanity type) |
|---|---|
| `/` | Ticker (`breakingNews`), lead + latest news (`post`), most read (by `views`), events, videos, real estate, BC Focus, classes, directory |
| `/news`, `/news?category=slug` | All news, filter by `category` |
| `/news/[slug]` | Article with rich text body, WhatsApp / Facebook / copy-link sharing, related stories |
| `/videos` | `video` (YouTube link; thumbnail is taken from YouTube if no image is uploaded) |
| `/events` | Upcoming `event`s only, sorted by date |
| `/real-estate` | `property` (sale) and `rental` |
| `/classes` | `classItem`, tap-to-call |
| `/restaurants` | `restaurant` (BC Focus offers) |
| `/directory` | `business`, grouped by category |
| `/studio` | Sanity Studio |
| `/api/revalidate` | Webhook endpoint (see below) |

## Project layout
- `src/app/(site)` public pages (header, footer, global CSS)
- `src/app/studio` Sanity Studio · `src/app/api/revalidate` webhook
- `src/components` UI · `src/lib` types, formatting, site settings (nav, name, tagline)
- `sanity/schemaTypes` content model · `sanity/lib` client, GROQ queries, data access, demo content

## Editing tips
- Editors: publish a **Category** first, then News articles. Set an image hotspot to control cropping.
- A `breakingNews` document appears in the ticker immediately (newest first, max 8).
- Without an uploaded image, cards show a typographic cover, so listings never look broken.
- Optional env vars: `NEXT_PUBLIC_SITE_URL` (share links / metadata) and `NEXT_PUBLIC_CONTACT_EMAIL` (shows an "advertise" link and footer email).

## Deploy
Push to GitHub, import in Vercel, add the env vars. In Sanity (manage → API → Webhooks) add a webhook to `https://YOURSITE/api/revalidate` using the same secret as `SANITY_REVALIDATE_SECRET`, so edits go live instantly (otherwise pages refresh every 60 seconds).
Also add your site URL to the project's CORS origins in Sanity so `/studio` can sign in.

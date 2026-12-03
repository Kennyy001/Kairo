# KAIRO — Anime, Manga & Manhwa

A dark, cinematic starter website based on the supplied KAIRO logo. Visual system: near-black backgrounds, blood-red accents, metallic/silver typography, Japanese-inspired editorial styling.

## Included
- Responsive homepage and navigation
- Anime / Manga / Manhwa catalog with search and category filters
- Title detail pages
- Watch page UI and episode selector placeholder
- Manga/manhwa reader placeholder
- Watchlist and profile placeholder pages
- Supplied generated KAIRO logo placed at `public/images/kairo-logo.png`
- AniList GraphQL search helper at `lib/anilist.ts`

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Content and integrations
- `lib/data.ts` currently contains sample catalogue entries. Replace with live API data.
- `lib/anilist.ts` demonstrates public anime metadata search via AniList GraphQL.
- MangaDex can be integrated for catalogue metadata subject to its API terms, rate limits, and attribution requirements.
- For playback, connect only a licensed streaming provider or media you have rights to distribute. The player is intentionally a placeholder; this project does not scrape or embed unauthorized streams.
- For manga/manhwa reading, connect a licensed publisher/content source. The reader is intentionally a placeholder.
- Supabase Auth + database can power accounts, favourites, watch progress, and continue-watching.
- Video.js or hls.js can be added after a lawful HLS source/provider is selected.

## Before production
- Verify all artwork/image URLs and replace sample placeholders with approved artwork from provider APIs.
- Add provider attribution and comply with API terms.
- Add authentication, database persistence, moderation, privacy policy, terms, and deployment environment variables.
- Generate a dedicated square favicon from the K emblem; the full promotional logo is currently used as a temporary icon.

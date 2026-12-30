# 2027 — A Year in the Making

A responsive vision board presented as an open photo book. It brings together hopes for a
meaningful career, closer family time, and feeling stronger and more at ease.

The site was assembled from a Lovable export and adapted into a static React app for independent
hosting. The original image assets are stored locally in `public/images`; the page does not depend
on Lovable-hosted assets or services.

## Run locally

```sh
bun install --frozen-lockfile
bun run dev
```

## Build

```sh
bun run build
```

The GitHub Actions workflow builds and publishes the site to GitHub Pages when changes are pushed
to `main`.

## Optional soundtrack

The soundtrack player has no autoplay or visible download control. The audio file is served from
external storage and is not included in this repository. A public audio URL can still be copied or
downloaded by someone who can access it; this player is not copy protection.

To enable it, upload an MP3 to a public Supabase Storage bucket and set the `VITE_SOUNDTRACK_URL`
repository variable under **Settings > Secrets and variables > Actions > Variables** to the file's
public URL. The URL is included in the public site build, so it is not a secret. Supabase documents
that anyone with a public asset URL can download that file in its
[public bucket documentation](https://supabase.com/docs/guides/storage/buckets/fundamentals).

For local development, set `VITE_SOUNDTRACK_URL` in `.env.local`. Leave it unset to hide the player.

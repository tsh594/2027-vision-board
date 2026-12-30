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

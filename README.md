# LILIYUH

Astro homepage for liliyuh.com. Use Node 22.12+ or 24 and npm.

- Install dependencies with `npm ci`.
- Start development with `npm run dev`.
- Run `npm run build` and `npm run preview` to check the static output in dist/.

Edit the section order in src/pages/index.astro. Each section owns its content and interactions in src/components/. The palette, layouts, responsive styles and motion rules live in src/styles/main.css. Outfit and Michroma are bundled locally via Fontsource. The artwork lives in public/.

Before launch, confirm the release date and replace planning copy when content goes live.

## Cloudflare Pages

Connect klokwark/liliyuh.com in Cloudflare Pages via Git integration.
Choose Astro, production branch main, repository root (leave blank), build command `npm run build`, output directory `dist`. Enable preview builds for feature/astro-home. The static build needs no tokens or runtime adapter. Node is pinned in .node-version.

Merge the reviewed branch before deploying main. Add liliyuh.com under Custom domains after the first successful deployment.

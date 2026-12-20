# LILIYUH

Astro site for [liliyuh.com](https://liliyuh.com). The Node version is pinned in `.node-version`.

## Local development

Run `npm ci`, then `npm run dev`. Use `npm run build` and `npm run preview` to check the static output.

The page lives in `src/pages/index.astro`. The masthead and footer share the links from `src/sections.ts`. Styles live in `src/styles/persona.css`. The three sampler buttons synthesize short sounds with Web Audio after a click. The motion control follows the operating system preference on first load.

## Cloudflare Workers

The production trigger for `liliyuh-com` watches `main` in the repository root. It runs `npm run build` followed by `npm run deploy`. Astro writes the site to `dist/`. The Cloudflare CLI deploys that directory as static assets. The route in `cloudflare.config.ts` serves the apex domain only.

Run `npm run build` then `npm run check:deploy` for a local dry run. The dry run does not publish files or change routes.

# Portfolio

A static Astro portfolio based on `~/Downloads/fag.png`. It uses Tailwind CSS and Lucide Astro icons, with small CSS animations and no client framework.

Live site: [www.luiz.ink](https://www.luiz.ink/). Pushes to `main` build the static site in GitHub Actions and rsync `dist/` to the VPS (`.github/workflows/deploy.yml`); nginx serves it from `/var/www/luiz.ink`. Needs the `VPS_HOST`, `VPS_USER` and `VPS_SSH_KEY` repo secrets.

Headings use the locally hosted Space Grotesk font and body text uses JetBrains Mono — the typeface of the tools a TypeScript/Go developer lives in. Both are SIL Open Font licensed; see [`public/fonts/OFL.txt`](public/fonts/OFL.txt).

## Customize

Edit [`src/config.ts`](src/config.ts) for the title, colors, animation timing, profile, featured projects, about text, contact email, and social links. The page shows About me and three projects in one screen, with X and LinkedIn links fixed at the bottom right. The Work with me text link opens an email draft, and Copy email provides a fallback in the same top-right row. Other projects are available through the GitHub link. Replace [`public/avatar.webp`](public/avatar.webp) with your own optimized image, or change `profile.image` in the config to another file in `public/`. The original profile photo is preserved at [`src/assets/avatar-source.png`](src/assets/avatar-source.png), and `public/avatar.webp` is a 294×294 black-and-white render of it, so the grayscale is baked into the pixels instead of a CSS filter. To refresh it after replacing the source, re-render a square grayscale WebP with the same luma weights the browser used (`0.2126`/`0.7152`/`0.0722`), so the page looks identical.

The Open Graph image at `/og-image.png` is generated during the static build from `meta.title`, `meta.description`, the dark theme colors, and the domain in `meta.siteUrl`. Text is converted to vector paths with opentype.js from the TTFs in `src/assets/fonts`, so the card renders identical brand type on any build machine with no system fonts required.

General icons use Lucide in [`src/components/Icon.astro`](src/components/Icon.astro). X and LinkedIn use their brand marks from Bootstrap Icons in [`src/components/BrandIcon.astro`](src/components/BrandIcon.astro), under the [MIT license](src/components/BOOTSTRAP-ICONS-LICENSE.txt).

## Run

```sh
npm install
npm run dev
```

Run `npm run build` to generate the static site in `dist/`.

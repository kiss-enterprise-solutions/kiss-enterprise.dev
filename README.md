# KISS Enterprise Solutions

Bilingual corporate website built with Nuxt 4, Vue 3 and Bootstrap 5.

## Development

```sh
npm ci
npm run dev
npm run generate
npm run preview
```

The site is statically generated for GitHub Pages. Russian is the default route
(`/`); English is at `/en/`. Both contain indexable, pre-rendered content,
localized SEO metadata and reciprocal language links.

## Content

- `app/data/site.ts` — Russian/English copy and verified external links.
- `app/data/requisites.ts` — editable public business details (shared by both languages).
- `app/components/SiteLanding.vue` — shared landing-page layout.
- `app/assets/scss/main.scss` — Bootstrap customization and existing brand palette.
- `public/logo.svg` — unchanged brand logo.

## Business details

Fill in the empty strings in `app/data/requisites.ts` with verified public
registration details. The Russian and English pages at `/requisites/` and
`/en/requisites/` share the same registration numbers; localized fields fall
back to the other language when left blank. The footer displays the registered
name, INN and OGRNIP only if provided. The link appears when at least one field
is filled; the empty dedicated pages are marked noindex. No fabricated numbers,
private addresses or bank details are displayed.

## Before publishing

- Confirm the offered services and founder information.
- Add verified business contacts and registration details when available.
- Review the existing Google Forms inquiry flow, including language, availability,
  personal-data handling and consent; no new backend or unverified contact details
  are introduced here.
- Confirm the research-project description and whether additional public materials
  can be shown.

The existing production deployment workflow targets main; development branches
should be reviewed before merging.

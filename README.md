# Nima Karimi — portfolio

Next.js 16 (App Router) + Tailwind CSS v4. Every page is statically generated.

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Editing content

All copy lives in two files; components only render it.

- `src/content/profile.ts`: name, links, hero, proof points, experience, education, skills
- `src/content/projects.ts`: the case studies (metrics, highlights, results, images)

The resume (`public/Nima_Karimi_Resume.pdf`) is the source of truth. When it changes, replace the PDF and update the matching text in `profile.ts`.

Images live in `public/images/<project>/`. ShelterCaseLink screenshots must show demo data only.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the site's origin (for example `https://example.com`) so social preview images resolve to absolute URLs.

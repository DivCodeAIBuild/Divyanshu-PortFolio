# Divyanshu Samdani — Developer Portfolio

A responsive, dark-first personal portfolio built with **Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Lucide / React Icons**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # ESLint
```

## Customize content

Most content lives in `lib/data.ts`:

- `profile` — name, tagline, email, resume path, verified social links
- `skillCategories` — expertise groups and technology icon keys
- `relayProject` / `expenseProject` — project copy, highlights, stack, deep dive, and repository URLs
- `experiences`, `education` — career timeline and education details

### Swapping the portrait

`public/profile.png` currently uses the avatar from the verified GitHub account `DivCodeAIBuild`. To use a professional headshot, replace `public/profile.png` (or change `profile.photoPath` in `lib/data.ts`). The hero has an automatic monogram fallback if the image is missing.

### Resume

`public/Divyanshu_Samdani_Software_Engineer_Resume.pdf` is copied from `Desktop/Resume_New/`. Replace this file to update the downloadable resume used by both hero and contact buttons.

### Verified links only

`relayProject.repoUrl` is intentionally unset because no public Relay repository was verified. When a public repository exists, add its URL there and the "View Repository" button appears automatically. Never add unverified repository or demo URLs.

## Theme & SEO

- Dark mode is the default; the theme toggle switches to light mode and persists the choice in `localStorage` with a no-flash inline script in `app/layout.tsx`.
- Metadata, Open Graph / Twitter cards (`app/opengraph-image.tsx`), Person JSON-LD, `app/sitemap.ts`, and `app/robots.ts` are configured.
- Set `NEXT_PUBLIC_SITE_URL` in your deployment environment (for example `https://your-domain.com`) so canonical, sitemap, and structured-data URLs point to the live site:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
```

## Contact form

The contact form validates input and opens the visitor's email client with a prefilled message addressed to `samdanidivyanshu@gmail.com`. It does not claim to send messages through a backend. To receive submissions directly in the browser, connect a form service or API route and replace `handleSubmit` in `components/contact.tsx`.

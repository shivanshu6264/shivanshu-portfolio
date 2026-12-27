# Shivanshu Tiwari · Portfolio

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and locally served variable fonts. The portfolio needs no account, API credentials or database. The project pages are generated at build time.

## Local development

Use Node.js 22.12+ or 24 and npm. Run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000).

## Quality checks

```sh
npm run lint
npm run build
npx playwright install chromium
npm test
```

The tests launch the production server on port 3151. Set `CHROMIUM_PATH` to use an existing Chromium executable. The suite covers keyboard and touch navigation, the command palette, downloads, project routes, social links, reduced motion, light and dark themes, accessibility and 404s. It does not send emails or require third-party logins.

## Editing

- Update the project descriptions and architecture steps in `lib/projects.ts`. Artwork is in `components/Artwork.tsx`.
- The GitHub activity section fetches recent public events on the server. Next.js revalidates the feed hourly. The section stays hidden when no usable data is available.
- Edit the introduction, background, education, certificate and skills in `app/page.tsx`.
- Keep `public/resume.pdf` free of phone numbers, private links and other sensitive information. Only the public PDF belongs in the repository.
- The canonical URL is defined in `lib/projects.ts`. Update it if the production domain changes.

## Vercel

Use the existing Vercel project connected to this repository. Keep the production branch on `master`. Open a pull request from `redesign/portfolio` and review the preview deployment on desktop and mobile. The Next.js preset and default build command are sufficient. No environment variables are required. Merge only after approving the preview. If automatic production deployments are disabled, promote the reviewed deployment from Vercel.

Chulha Village is a [Next.js](https://nextjs.org) 16 (App Router) project using React 19, Tailwind CSS 4, and shadcn/ui components.

## Prerequisites

- Node.js 20 or later
- npm (this project uses `package-lock.json`; don't mix in yarn/pnpm/bun lockfiles)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local dev server with Turbopack |
| `npm run build` | Build the app for production |
| `npm run start` | Start the production server (run `build` first) |
| `npm run lint` | Run ESLint |

## Project Structure

- `src/app` — routes, layouts, and pages (App Router)
- `src/components` — shared UI components
- `src/lib` — utilities/helpers
- `public` — static assets (images, menu, icons)

## Notes

- This project pins Next.js `16.2.12`, which introduces breaking changes relative to earlier Next.js versions. Before making framework-level changes, check the docs bundled in `node_modules/next/dist/docs/`.
- Image optimization is configured in `next.config.ts` to allow remote images from `images.unsplash.com`.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

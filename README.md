# Majestic Ceremonials Website

Marketing website for **Majestic Ceremonials**, a wedding and convention center in Triprayar, Kerala. It is a single-page site with these sections: hero, about, venue, facilities, gallery, testimonials, booking and contact.

## Tech stack

- [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for the dev server and production build
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) components (built on Radix UI)
- [React Router](https://reactrouter.com/) for client-side routing

## Getting started

You need Node.js 22.12 or later.

```sh
npm install
npm run dev
```

The dev server runs at http://localhost:8080.

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload           |
| `npm run build`   | Build the production site into `dist/`         |
| `npm run preview` | Serve the production build locally to check it |
| `npm run lint`    | Run ESLint                                     |

## Project structure

```
public/              Static files served as-is (favicon, robots.txt, social share image)
src/
  assets/            Venue photos used by the site
  components/        Page sections (HeroSection, GallerySection, ...)
  components/ui/     shadcn/ui components
  pages/             Routes: Index (home) and NotFound (404)
netlify.toml         Netlify build, redirect and header settings
```

To change the site's content, edit the section components in `src/components/`. Page title, description and social share tags are in `index.html`.

## Deployment

The site is deployed on [Netlify](https://www.netlify.com/). All settings are in `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Redirects:** every path serves `index.html`, so React Router can show the 404 page for unknown URLs
- **Headers:** basic security headers, and long-term caching for the fingerprinted files in `/assets/`

With the repository connected to Netlify, every push to `main` builds and deploys the site. To set it up the first time, go to **Add new site → Import an existing project** in Netlify and pick this repository. Netlify reads `netlify.toml`, so the build settings need no changes.

## Security

Check dependencies for known vulnerabilities with:

```sh
npm audit
```

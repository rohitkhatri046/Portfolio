# Rohit Raj — Portfolio

A responsive developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide.

## Run locally

```bash
npm ci
npm run dev
```

Create a production build with `npm run build`.

## Deploy to GitHub Pages

In the repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions** once.

After that, pushes to `main` or `master` trigger `.github/workflows/deploy.yml`. It builds the site and publishes the `dist` directory to GitHub Pages.

For this repository, the published URL is `https://rohitkhatri046.github.io/Portfolio/`.
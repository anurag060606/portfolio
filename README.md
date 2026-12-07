# Anurag — Portfolio (React + Vite)

This is a proper React project converted from the uploaded Claude HTML export. The original page layout, typography, colours, sections, footer, hash navigation, and live IST clock have been retained.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named `portfolio`.
2. Upload the contents of this project (the files inside this folder, not the outer folder).
3. In `vite.config.js`, ensure `base: "/portfolio/"` matches your repository name. For a repository named `YOUR_USERNAME.github.io`, use `base: "/"`.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.
6. Create `.github/workflows/deploy.yml` (or use the included workflow if present) to build and deploy the `dist` folder.

### GitHub Actions workflow

Create `.github/workflows/deploy.yml` with:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Customize your content

- Edit `src/data.js` to change projects, articles, and experience entries.
- Clicking a project opens its own page at `#project/<slug>`; clicking an article opens its reading page at `#article/<slug>`.
- Each project object supports `overview`, `role`, `stack`, `sections`, `links`, `cover`, and `images` fields. Add images under `public/assets/` and reference them as `/assets/filename.png`.
- Each article object supports `content` blocks. Supported block types are `paragraph`, `heading`, `list`, `image`, and `code`. For example:

```js
content: [
  { type: "paragraph", text: "An opening paragraph..." },
  { type: "heading", text: "A section heading" },
  { type: "paragraph", text: "More article text..." },
  { type: "image", src: "/assets/diagram.png", caption: "System diagram" },
  { type: "code", text: "module example;\nendmodule" },
  { type: "list", items: ["First point", "Second point"] }
]
```
- Edit the introduction and background section in `src/App.jsx` / `src/data.js`.
- Put images in `public/assets/`, then reference them as `/assets/filename.png` in `src/data.js`.
- Replace the `mailto:` placeholders and LinkedIn URL in `src/App.jsx`.
- The original HTML contained placeholder copy and no actual project/article images; those placeholders have been preserved rather than inventing content.
# Luis Eduardo Suarez Arroyo — Portfolio

Personal portfolio for [Luis Eduardo Suarez Arroyo](https://github.com/LuisESuarezA), Data Scientist.

**Live site:** [https://luisesuareza.github.io](https://luisesuareza.github.io)

Built with React, Bootstrap, styled-components, and the [GitHub REST API](https://docs.github.com/en/rest). Originally based on the [github-react-portfolio-template](https://github.com/mshuber1981/github-react-portfolio-template).

## Features

- Responsive portfolio with light / dark themes
- English ↔ Spanish language toggle (nav **EN / ES**)
- Sections: About, Experience, Education, Skills, Projects, Interests, Writing, Contact
- Featured GitHub projects with custom titles, descriptions, and tags
- Résumés in English (`public/resume.pdf`) and Spanish (`public/resume-es.pdf`)
- Deploy via GitHub Actions on every push to `main`

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 18+ (20 recommended)
- npm

### Install and run locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

## Project structure (content)

| Path | Purpose |
|------|---------|
| `src/data.js` | GitHub username, skill icons, featured repo names, project images, Formspree URL |
| `src/i18n.js` | All EN / ES copy (hero, about, experience, education, skills, projects, contact, etc.) |
| `public/resume.pdf` | English CV |
| `public/resume-es.pdf` | Spanish CV |
| `.github/workflows/deploy.yml` | GitHub Pages deploy workflow |

### Update featured projects

In `src/data.js`, set the repo names to show on the home page (order is preserved):

```js
export const filteredProjects = [
  "DayTradingBot",
  "IA",
  "proyectoNoSqlo2023",
  "gitActions",
];
```

Then update titles, descriptions, and tags for each language in `src/i18n.js` under `projects.featured`.

Optional: map custom images in `projectCardImages` inside `src/data.js`.

### Update bilingual content

Edit `src/i18n.js`:

- `translations.en` — English
- `translations.es` — Spanish

Education grade, experience bullets, skill categories, and UI labels all live there.

### Contact form

The contact form uses [Formspree](https://formspree.io/). Set your endpoint in `src/data.js`:

```js
export const formspreeUrl = "https://formspree.io/f/YourEndpoint";
```

If the endpoint is not configured, the site shows a mailto fallback instead.

## Deploy to GitHub Pages

This repo is a user site (`username.github.io`). Pushing source to `main` alone is not enough unless Pages is wired to a build step.

### Recommended: GitHub Actions

A workflow is included at `.github/workflows/deploy.yml`. It builds the app and deploys the `build/` folder on every push to `main`.

**One-time setup on GitHub**

1. Open the repository → **Settings → Pages**
2. Under **Build and deployment → Source**, choose **GitHub Actions**
3. Push to `main` (or run the workflow manually from the **Actions** tab)
4. Approve the `github-pages` environment if GitHub asks on the first run

After that:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

Check progress under the **Actions** tab. When it is green, refresh [https://luisesuareza.github.io](https://luisesuareza.github.io) (hard refresh if an old service worker is cached).

### Alternative: manual `gh-pages` deploy

If Pages is still set to deploy from the `gh-pages` branch:

```bash
npm run deploy
```

That runs `npm run build` and publishes `build/` to `gh-pages`. Prefer switching Pages to **GitHub Actions** so a normal `git push` is enough.

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Local development server |
| `npm run build` | Production build into `build/` |
| `npm run deploy` | Build and publish to the `gh-pages` branch |
| `npm test` | Run tests |

## License

[MIT](./License.md)

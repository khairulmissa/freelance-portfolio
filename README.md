# Khairul Miswany · Freelance portfolio

Single-page portfolio for freelance work. Vanilla JavaScript with Vite, no UI framework.

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Content

| File | Holds |
|---|---|
| `src/data/profile.js` | Contact details, availability, response time |
| `src/data/projects.js` | Projects, filters and case studies |
| `src/data/services.js` | Services, inclusions, timelines, starting prices |
| `src/data/process.js` | Project steps |
| `src/data/faq.js` | FAQ |
| `index.html` | Hero, featured client, about and contact copy |
| `public/images/` | Images, referenced as `/images/<file>` |

Set `from` in a service to a number to show “From RM …”, or leave it `null` for “Quoted per project”.
A project with `cover: null` shows its `monogram` text in place of an image.

## Deploy

Pushing to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.
In the repository settings, set **Pages → Source** to **GitHub Actions**.

The contact form needs no server: it opens WhatsApp or the visitor's email app with the brief filled in.

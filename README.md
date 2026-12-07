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

Netlify reads `netlify.toml`. The contact form uses Netlify Forms; enable form detection in the Netlify dashboard.

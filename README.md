# Space Portfolio

Space-themed personal portfolio built with React + Vite. It highlights projects,
experience, and a tech stack with orbit-style visuals, plus a contact modal and
motion flourishes.

## Features
- Starfield backdrop, custom cursor, and animated reveals
- Space Day/Night theme toggle saved to `localStorage`
- Typed role loop that respects reduced-motion preferences
- Projects grid with modal details and screenshot carousel placeholders
- Orbiting tech stack map with category filters
- Contact form and modal (local-only submission state)

## Tech stack
- React 18
- Vite 5
- React Icons
- CSS (custom layout, animation, and visuals)

## Getting started
```bash
npm install
npm run dev
```

Build and preview:
```bash
npm run build
npm run preview
```

## Customize content
- `src/data/portfolio.js` for projects, tech stack, timeline, and logs
- `src/data/constants.js` for roles, filters, and navigation sections
- `src/sections/Hero.jsx` for hero copy and the resume link
- `src/sections/About.jsx` for ID card details
- `src/sections/Contact.jsx` for social links and email
- `src/components/Navigation.jsx` for the displayed name
- `index.html` for the page title and meta description

## Assets
- `src/assets/` for imagery
- Place your resume at `public/resume.pdf` (linked from the hero section)

## Deployment
Build output lives in `dist/`. Deploy it to any static host (Netlify, Vercel,
GitHub Pages, S3, etc.).

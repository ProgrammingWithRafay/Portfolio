# Portfolio

Personal engineering portfolio for Rafay, featuring Full-Stack and MLOps projects with interactive architecture case-study drawers. Supports persisted dark and light themes with responsive layouts from mobile to desktop.

Live URL: `https://<your-deployment-url>`

## Tech Stack

- React 18 & TypeScript
- Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Phosphor Icons (`@phosphor-icons/react`)
- Manrope & IBM Plex Mono (Google Fonts)

## Project Structure

```text
public/
  favicon.svg
  Rafay_CV.pdf
src/
  app/App.tsx
  assets/rafay.jpg
  components/
    About.tsx, Contact.tsx, Experience.tsx, Footer.tsx, Hero.tsx, Navbar.tsx,
    NotFound.tsx, ProjectDrawer.tsx, Projects.tsx, Reveal.tsx, TechStack.tsx
  data/portfolio.ts
  hooks/useTheme.ts
  styles/
    fonts.css, index.css, tailwind.css, theme.css
  main.tsx
  vite-env.d.ts
```

## Local Development

```bash
npm install
npm run dev
npx tsc --noEmit
npm run build
```

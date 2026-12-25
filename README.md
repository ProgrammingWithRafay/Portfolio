# Rafay | Engineering Portfolio

Personal engineering portfolio showcasing full-stack platforms, reproducible MLOps pipelines, and containerized cloud inference services.

## Architecture & Stack

- **Framework:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS v4 with flat matte light/dark theme tokens and restrained emerald accent (`src/styles/theme.css`)
- **Typography:** Manrope & IBM Plex Mono mapped to a named type scale
- **Icons:** `@phosphor-icons/react`
- **Structure:**
  - `src/data/portfolio.ts`: Typed project inventory, inline architecture pipelines, case-study benchmark/latency tables, 18-tool core stack, and education profile
  - `src/hooks/useTheme.ts`: Persisted dark/light theme hook synced with `prefers-color-scheme`
  - `src/components/`: Modular section components (`Navbar`, `Hero`, `Projects`, `ProjectDrawer`, `TechStack`, `About`, `Contact`, `Footer`, `Reveal`, `NotFound`)

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm run build
```

## Contact

- **Name:** Syed Muhammad Rafay Ali
- **Email:** rafayalishah74@gmail.com
- **GitHub:** https://github.com/ProgrammingWithRafay
- **LinkedIn:** https://www.linkedin.com/in/syed-muhammad-rafay-ali-b78b5937a/

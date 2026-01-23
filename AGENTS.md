# Repository Guidelines

## Project Structure & Module Organization
Source lives under `src`, with `app.tsx` bootstrapping shared layout and `main.tsx` mounting Vite’s root. Feature code is grouped by intent: `components/` holds reusable UI, `pages/` maps directly to router entries from `router.tsx`, `hooks/` encapsulates stateful logic, and `lib/` stores cross-cutting utilities and services. Styling assets live in `styles/` (Less + Tailwind layers), while brand imagery and SVGs belong in `assets/`. Localization keys under `i18n/` power `react-i18next`; regenerate typed resources into `types/resources.ts` whenever keys change.

## Build, Test, and Development Commands
- `yarn dev`: Launch Vite with hot module reload; default port 5173.
- `yarn build`: Run `yarn typecheck` and emit production assets into `dist/`.
- `yarn typecheck` / `yarn typecheck:watch`: Strict TS validation with no emit.
- `yarn lint` / `yarn lint:fix`: ESLint for `.ts/.tsx` plus Stylelint for Less.
- `yarn translate`: Use Transmart to sync remote translations defined in `transmart.config.ts`.
- `yarn i18next-resources-for-ts`: Regenerate typed locale resources before committing.

## Coding Style & Naming Conventions
TypeScript, React 18, and Tailwind are the defaults. Follow Prettier formatting (2-space indentation, single quotes via config) and keep JSX attributes sorted logically. Components, hooks, and context providers use PascalCase file names; hooks begin with `use`. Favor functional, prop-driven components and consolidate Tailwind classes via `clsx` or `class-variance-authority`. Keep Less modules colocated with the component they style and import through `styles/` entrypoints when shared.

## Testing Guidelines
No automated suites ship yet; start introducing Vitest + React Testing Library with files named `*.test.tsx` colocated next to the unit under test. Tests should cover routing contracts, data-fetching hooks, and i18n fallbacks at minimum. Run `yarn test` once the script is defined and block merges on failures. Snapshot UI that depends on Tailwind class strings to catch regressions.

## Commit & Pull Request Guidelines
This repo enforces Conventional Commits through Husky/Commitlint (`type(scope?): message`). Keep scopes aligned with top-level folders, e.g., `feat(pages): add contact CTA`. Each PR should include: concise description, screenshots for visual changes, references to issues, and notes about localization or config updates. Ensure lint, typecheck, and (once available) tests pass locally before requesting review; CI relies on those signals.

## Security & Configuration Tips
Environment variables belong in `.env.local` (never commit). When integrating third-party services, guard secrets via Vite’s `VITE_` prefix. Review `tailwind.config.js` and `transmart.config.ts` before altering design tokens or translation namespaces to prevent unexpected production drift.

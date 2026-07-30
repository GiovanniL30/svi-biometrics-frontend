# SVI-Biometrics

A React-based identity verification (KYC) wizard with face detection and liveness verification.

## Tech Stack

| Layer          | Technology                                    |
| -------------- | --------------------------------------------- |
| **Framework**  | React 19, TypeScript 6, Vite 8                |
| **UI Library** | Glin UI (`@glinui/ui`, `@glinui/tokens`)      |
| **Styling**    | Tailwind CSS v4                               |
| **Build Tool** | Vite 8 with Rolldown + Babel (React Compiler) |
| **Linting**    | ESLint 10 + typescript-eslint                 |

## Project Structure

```
src/
├── App.tsx                  # Root component
├── main.tsx                 # Entry point
├── index.css                # Global styles + Tailwind + SF Pro fonts
├── assets/                  # Static assets (hero.png, icons)
├── fonts/SF_Pro/            # SF Pro font family OTF files
public/                      # Favicon and SVG icons
dist/                        # Build output (gitignored)
```

## Setup

### Prerequisites

- **Node.js** >= 20 (uses Vite 8 and TypeScript 6)
- **npm** >= 10 (or compatible package manager)

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the Vite dev server (default: `http://localhost:5173`).

### Build

```bash
npm run build
```

Runs `tsc -b` for type checking, then `vite build` to produce the production bundle in `dist/`.

### Preview

```bash
npm run preview
```

Serves the production build locally for verification.

### Lint

```bash
npm run lint
```

Lints all source files with ESLint 10.

## Theming & Styling

### Typography

- **Font Family:** SF Pro (local `.OTF` files in `src/fonts/SF_Pro/`)
- **Weights:** Regular (400), Medium (500), Bold (700), plus italic variants (100–900)
- **Scaling:** Defined by Glin tokens (`@glinui/tokens/theme.css`)

### Colors

- **Primary Gradient:** `#7C5CFF` → `#0F77FF` (buttons, active progress steps)
- **Accent Blue:** `#8CA6FF`, `#9BB0FF` (labels, links)
- **Success Green:** `rgb(110 231 183)` (face guide when face is positioned)
- **Glass Surface:** White at 5–15% opacity on dark backgrounds with `backdrop-filter: blur()`
- **Overlay:** `rgba(0 0 0 / 0.28)` (face guide cutout)

### CSS Overrides

Key overrides in `src/css/overrides.css` (referenced by the app):

- Removes Glin's dark modal backdrop overlay for full background visibility
- Applies `10px` backdrop blur on `[role="dialog"]`
- Hides the default modal close button
- Adds an oval face-positioning guide with animated border color transitions
- Defines the camera preparation two-column layout

## How It Works

A single-page modal wizard driven by a Zustand store with 7 screens:

1. **Identity Details** — Select a Philippine government ID type, enter the ID number and demographic details.
2. **Review & Consent** — Review entered info and consent to facial data processing.
3. **Camera Preparation** — Tips displayed before the face scan begins.
4. **Face Capture & Liveness** — Opens the front-facing camera, detects face position via `FaceDetector` API (Chromium), captures a JPEG frame when aligned.
5. **Loading** — Simulates verification processing.
6. **Success** — Verification passed.
7. **Failed** — Verification failed.

State is managed by `useVerificationStore` (Zustand). A 3-step progress indicator tracks identity entry → review → face capture.

## Branch Strategy

- **`main`** — Stable, production-ready code. Only merged from `dev` after full review and verification.
- **`dev`** — Main working branch. All feature/fix branches are merged here first.
- **`feature/<name>`** — Feature branches created from `dev`. Name them descriptively (e.g., `feature/id-selector`, `fix/camera-permission`).

## Development Workflow

1. **Branch** — Create a feature branch from `dev`: `git checkout dev && git checkout -b feature/<name>`.
2. **Develop** — Run `npm run dev` for hot-reload. The React Compiler auto-memoizes components.
3. **Lint** — Run `npm run lint` before committing; ensure no new errors or warnings.
4. **Type-check** — `npm run build` includes `tsc -b`; fix any type errors.
5. **Commit** — Use clear, conventional commit messages (e.g., `feat: add ID type selector`).
6. **PR to `dev`** — Open a pull request against the `dev` branch.
7. **Merge to `main`** — Once `dev` is stable and reviewed, merge `dev` into `main`.

## Contributing

1. Clone the repository.
2. Sync your local `dev` branch: `git checkout dev && git pull upstream dev`.
3. Create a feature branch from `dev` (`git checkout -b feature/your-feature`).
4. Make your changes.
5. Run linting and type checking (`npm run lint && npm run build`).
6. Commit your changes (`git commit -m 'feat: add your feature'`).
7. Push to the branch (`git push origin feature/your-feature`).
8. Open a pull request against the `dev` branch.

### Coding Standards

- **TypeScript** — Strict mode enabled. Avoid `any`.
- **React** — Functional components with hooks. Use the React Compiler (auto-memoization via Babel plugin).
- **Styling** — Tailwind utility classes. Prefer Glin UI primitives before custom CSS.
- **State** — Zustand stores for global state; React state for local UI state.
- **Formatting** — Prettier (see `.prettierrc`). Run ESLint before pushing.

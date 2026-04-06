# Cozy Backgrounds

Real-time interactive backgrounds for your screen. Pick a scene, set a mood.

## Getting Started

```bash
# Clone with submodules
git clone --recurse-submodules <repo-url>

# Install dependencies
npm install

# Build scene assets
cd scenes/synthcity && npm install && npm run build && cd ../..

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to browse available backgrounds.

## Architecture

- **Next.js 16 + TypeScript + Tailwind** — main app framework
- **Scenes** live in `scenes/` as git submodules, served via an API route at `/api/scenes/<name>/`
- Each scene runs in an isolated iframe, keeping the original code untouched
- The wrapper provides navigation, fullscreen controls, and will later support scheduling

## Adding a New Scene

1. Add the scene repo as a submodule: `git submodule add <url> scenes/<name>`
2. Build it if needed
3. Add an entry to the `scenes` array in `src/app/page.tsx`

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Three.js (via SynthCity scene)

# Portfolio

Personal portfolio site built with Next.js 16, React 19, and Tailwind CSS v4.

## Tech

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Motion
- UI SDK (`@ui-sdk/react`, beta, pinned)

## Getting Started

```bash
bun install
bun run dev
```

Build and run:

```bash
bun run build
bun run start
```

## Scripts

- `bun run dev`
- `bun run build`
- `bun run start`
- `bun run lint`

## Structure

```txt
src/
  app/                # Next.js routes
  components/
    ui/               # Reusable components
    icons/
  features/           # One folder per page section, plus navigation and loader
  utils/              # Small helpers
  config/             # App config
tools/                # Not shipped: the source of the 3D objects
```

## Notes

- `components/ui/` is for global reusable primitives/components.
- `features/*/components/` is for feature-specific pieces only.
- The front page is a table with one object per project, and a closer look at each below it. Contact ends every page.
- The objects are rendered pictures in `public/images/objects`, one per moving part. `src/features/stage/objects.ts` puts them together and moves them. Their 3D source is `tools/objects/scene.js`.
- Absolute imports use the `@/` alias mapped to `src/`.

# Project preview images (Phase 4)

Add one image per project here, named by the project `slug` in
`src/data/projects.ts`:

- `careerpilot-ai.webp`
- `the-last-dataset.webp`
- `studysphere-ai.webp`
- `buildmate-ai.webp`

Then replace the wireframe mock in `src/components/ProjectIndex.tsx`
with a `next/image` `<Image />` that points to `/projects/{slug}.webp`.

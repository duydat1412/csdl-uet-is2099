# GlinUI Decorative Modules (Locked Vendor Snapshot)

- **Repository:** https://github.com/GLINCKER/glinui
- **Locked Commit (`@glinui/ui@0.1.1`):** `62134ef0dafc2fc1c85d221a23c562ba0519669d`
- **License:** MIT License (preserved in `./LICENSE`)
- **Fetch Date:** `2026-12-01`

## Modules & SHA-256 Checksums

| File | Upstream Source | SHA-256 (upstream raw) |
| --- | --- | --- |
| `aurora-background.tsx` | `packages/ui/src/components/aurora-background.tsx` | `06760b4dc35605354a33287d51b28131aef75f48b3c8cc3521842aa10fd6caa5` |
| `dot-pattern.tsx` | `packages/ui/src/components/dot-pattern.tsx` | `4c6bdf7c570f4bf9fe561a78df64a65c4e1bfcd04d8a1a58b992c8766e72746d` |
| `blur-fade.tsx` | `packages/ui/src/components/blur-fade.tsx` | `db8da5c1d8cefaa3091c3ccd89e0f032b497eba93585efb3159843c94c4e5181` |
| `LICENSE` | `LICENSE` | `5a8d2fca96c9de3428400d2181b22540bbdc5ac5a6abb74d48ebe3409179116a` |

## Local Deviations from Upstream
- Replaced upstream `../lib/cn` import with shared `@/lib/utils` (`cn`).
- Added `data-glin-aurora` + `data-aurora-blob` on `AuroraBackground` and `data-glin-dot-pattern` on `DotPattern` so reduced-transparency & reduced-motion media styles/tests target them cleanly without altering component API.
- Guarded `window.matchMedia` and `typeof IntersectionObserver === 'undefined'` in `BlurFade` so environments without `IntersectionObserver` render the final state immediately (`opacity: 1`).
- Replaced `ease-standard` with Tailwind v4 built-in `ease-out` and moved `@keyframes aurora-shift` to `src/styles/glin-decor.css`.

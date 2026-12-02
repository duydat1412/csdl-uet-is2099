# Liqui UI Registry Components

- **Source:** https://liqui.design/docs (`https://github.com/leefanv/liqui-design`)
- **Locked package versions:** `@liqui-design/glass@0.8.0`, `@base-ui/react@1.9.0`, `@radix-ui/react-icons@1.3.2`
- **License:** MIT License (Copyright (c) 2026 Fan Li — see verbatim upstream copy in [`LICENSE`](./LICENSE))
- **Fetch date:** 2026-12-01

## Registry Provenance & SHA-256 Checksums

| Item | Registry URL | Date | SHA-256 (JSON payload) | Local Files |
| --- | --- | --- | --- | --- |
| `liqui` | https://liqui.design/r/liqui.json | `2026-12-01` | `2d1d82b9e8780b527a62858eae555f2f2d3aeea5dc47cff8c4116f69f80467d4` | cssVars |
| `lens` | https://liqui.design/r/lens.json | `2026-12-01` | `bebedd3bf6ce2dc5212d4803347fbcd2e04ba86d0abb9240874e44176245375f` | `lens.tsx` |
| `select` | https://liqui.design/r/select.json | `2026-12-01` | `36dbc9e90ae993b8071258a75fa020b68fa037c2303f3fdf2874999a117c1e9e` | `select.tsx` |
| `tabs` | https://liqui.design/r/tabs.json | `2026-12-01` | `292a087b04f65ff26cb4b6ad608b5a5908d1059c8f1a00601f146ebdc1bd2b4c` | `tabs.tsx` |
| `tab-bar` | https://liqui.design/r/tab-bar.json | `2026-12-01` | `278d3786f80a3f81697b7349af20121a7402b2faa0bf28c9ff0fc021427d80e0` | `tab-bar.tsx` |
| `toolbar` | https://liqui.design/r/toolbar.json | `2026-12-01` | `1002aff1d782d4091b55b39a574d4e867b57f900f151aeab485be5ce207c7ba3` | `toolbar.tsx` |
| `toggle` | https://liqui.design/r/toggle.json | `2026-12-01` | `842ce64ab36e9d5ef7c629e91dd77306c66e1eef4854255e9f09724252e1e53a` | `toggle.tsx` |
| `toggle-group` | https://liqui.design/r/toggle-group.json | `2026-12-01` | `1f4caef308a4d00e926eb0b7fb97e84ebfc96fab67de9f5883d4f01834b97454` | `toggle-group.tsx` |
| `switch` | https://liqui.design/r/switch.json | `2026-12-01` | `3cee80a1c27b33220aa99b6364c3a90daadf3dfd5a41ffed410499f25c1825ed` | `switch.tsx` |
| `button` | https://liqui.design/r/button.json | `2026-12-01` | `68562fd44ec00a8d2f29a53dd226fe50954753a34e7038c0b296965f0de16706` | `button.tsx` |
| `dialog` | https://liqui.design/r/dialog.json | `2026-12-01` | `3f4af718c64acd5cdc8075221f02d741dfe0b584f37339dd634504f96d1acf22` | `dialog.tsx` |
| `alert-dialog` | https://liqui.design/r/alert-dialog.json | `2026-12-01` | `6f8e46c1f494071abc6e15901681acdf3416be2343088328cc564032ff86b06c` | `alert-dialog.tsx` |
| `drawer` | https://liqui.design/r/drawer.json | `2026-12-01` | `68f48ef101755a35442de0ac46d90955e6b360b2fd7c6eafcb0cdfa29da04e66` | `drawer.tsx` |
| `collapsible` | https://liqui.design/r/collapsible.json | `2026-12-01` | `383c20a09137d7e4b35b6121f9be3125183fa6ccff6c348f89eeb6f8f4bc4738` | `collapsible.tsx` |
| `accordion` | https://liqui.design/r/accordion.json | `2026-12-01` | `96dafc36fb379acb934d68812388a846ea3de0cf2d560ce879130843033a17ba` | `accordion.tsx` |
| `progress` | https://liqui.design/r/progress.json | `2026-12-01` | `fd7bfff0e56fb9232b769f228b0d219f34dddcdd5c8a4545cff42325eec10007` | `progress.tsx` |
| `tooltip` | https://liqui.design/r/tooltip.json | `2026-12-01` | `e8cbc56a00f972e8787bea1e5116f2226afe910643ab137efbaca9c15072be5d` | `tooltip.tsx` |
| `radio-group` | https://liqui.design/r/radio-group.json | `2026-12-01` | `43f30ef4bee11fb8963d33c48126be501bbe6943fe4363d2ea7467dc3ce327a9` | `radio-group.tsx` |
| `checkbox` | https://liqui.design/r/checkbox.json | `2026-12-01` | `a0ab3368e47856af5a16d66fb523085b587d1f57ec3c57f25c0aa63cdfb12dc0` | `checkbox.tsx` |
| `number-field` | https://liqui.design/r/number-field.json | `2026-12-01` | `feac1e8d8a134e37d9520fbca9cb3e8e85b49ccad07c9dad85c7bf154a429e2a` | `number-field.tsx` |
| `slider` | https://liqui.design/r/slider.json | `2026-12-01` | `917cf18b6a3583abff8282e4eb7ff2afedbe22b22f4266398b49e5989e3457f4` | `slider.tsx` |
| `input` | https://liqui.design/r/input.json | `2026-12-01` | `f19bc28c3ff72c7cdefe168e05b8a5bd737f3b836dc0d0d6e31a56dd51f5179c` | `input.tsx` |
| `toast` | https://liqui.design/r/toast.json | `2026-12-01` | `bf85b4d0508ddbfeeb0c534f8fda691ec2559aa473d43eaddee1fcb279593892` | `toast.tsx` |

## Local Deviations from Upstream
- Normalized upstream `@/registry/liqui/{lib,ui}/...` imports and `@/lib/lens` to sibling relative imports (`./...`) so all files live cleanly under `src/components/ui/liqui/`.
- Added Tailwind v4 `scale` property to `transition-[...]` (`transition-[transform,scale,opacity]` / `transition-[opacity,transform,scale]` / `transition-[transform,scale,box-shadow]`) in `select.tsx`, `dialog.tsx`, `alert-dialog.tsx`, `tooltip.tsx`, `checkbox.tsx`, and `button.tsx`: Tailwind v4 emits standalone CSS `scale: ...` for `scale-*` utilities rather than `transform: scale(...)`, so upstream `transition-[transform,opacity]` omitted scale enter/exit interpolation until `scale` was added explicitly.
- Added thin header/panel compose slots (`chromeStart`, `chromeEnd`, `chromeHidden`, `panels`, `TabBarPanel`) in `tab-bar.tsx` and guarded `paintField()` when `TabBarSearch` is omitted so `wipe(barRef)` does not apply a 58px trailing `clip-path` crop when `barWidth === rowWidth`.

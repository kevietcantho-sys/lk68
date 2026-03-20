# Frontend Recovery

This directory contains a best-effort conversion of the deployed frontend artifacts into editable files.

## What Was Recovered

- `lucky-admin/`
  - Extracted from webpack bundles that still embed `webpack:///./src/...` source URLs.
  - Plain `.js` modules are restored to their original `src/` paths.
  - Vue SFCs are split into:
    - `.script.js`
    - `.render.js`
    - `.style.css`
  - This is the closest thing to original source available in the shipped files.

- `lucky-ui/`
  - Extracted from a production Next.js static export.
  - Original app source files are not embedded, so recovery is route-based.
  - Each route folder contains:
    - exported `index.html`
    - exported `index.txt`
    - `route.json` mapping the route to its page and shared chunks
  - Referenced JS/CSS chunks are copied under `lucky-ui/_next/`.

- `lucky-ui-next/`
  - Reconstructed as a Next.js-like `app/` tree.
  - Interactive pages/layouts come from recovered webpack module factories in the route chunks.
  - Static legal pages are rebuilt from the embedded flight payload in `index.txt`.
  - This is closer to editable Next source than the raw route/chunk dump, but still requires manual cleanup to become buildable.

## Limits

- `lucky-admin` files are editable but may still contain webpack-generated import/export wrappers.
- `lucky-ui` cannot be restored to the original Next.js project structure without the real repository or source maps.
- Only shipped code was recovered. Build config, package manifests, and unpublished developer tooling are not present in the deployment artifacts.

## Regenerate

```bash
node tools/recover-frontends.mjs
```

## Summary

- `lucky-admin`: 245 files written from 40 bundles
- `lucky-ui`: 51 files written across 16 routes
- `lucky-ui-next`: 39 files written across 16 recovered app routes/layouts

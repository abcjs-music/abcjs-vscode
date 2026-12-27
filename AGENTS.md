# AGENTS.md

Guidance for coding agents working in this repo. Project basics — features, usage, settings, publishing — are documented in [README.md](README.md); read it first and keep it up to date when behavior changes.

## Commands

- `npm run compile` — tsc build to `out/`; used by F5 dev and by tests.
- `npm run clean` — deletes `out/`. tsc never removes stale outputs, so run this after moving, renaming or deleting source files (orphaned `.js` files would otherwise be picked up by the test glob).
- `npm run esbuild` (alias `npm run build`) — bundles to `out/extension.js`; `vscode:prepublish` minifies that same file for publishing. `main` in `package.json` points at `out/extension.js` — keep the tsc and esbuild outputs on that path.
- `npm run lint` — ESLint over `src/`.
- `npm test` — downloads and launches a real VS Code instance via `@vscode/test-electron`. It is an integration test, not a unit-test runner, and needs a display.
- `npm run test-unit` — runs the pure unit tests in `src/test/unit/` with plain mocha (compiles and lints first). No VS Code download, works headless; use for fast feedback.

## Conventions and gotchas

- Extension entry point is `src/extension.ts` (VS Code API glue). Pure logic is extracted into `src/drag.ts` and `src/preview.ts` — keep them free of `vscode` imports so their tests in `src/test/unit/` can run under plain mocha. VS Code-dependent tests live in `src/test/suite/`.
- Grammar source is `abc.tmGrammar.tmLanguage.yml`; `abc.tmGrammar.json` is generated from it — edit the YAML, not the JSON.
- Changelog is `CHANGELOG.org` (Org format, not Markdown). Bump the version in `package.json` when releasing.
- The abcjs library is loaded from a CDN at runtime, not bundled with the extension.
- Publishing: bump the version in `package.json` + `CHANGELOG.org`, tag the commit `vX.Y.Z` and push the tag — `.github/workflows/publish.yml` publishes via OIDC trusted publishing (see README). Manual alternative: `npx vsce package`, then upload the .vsix from the Marketplace publisher page. `publish.cmd` and `npm run publish` are deprecated (PAT-based).
- Files must use LF line endings for sheet-to-code offsets to match (see README "Known Issues").

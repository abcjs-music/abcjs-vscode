# AGENTS.md

Guidance for coding agents working in this repo. Project basics — features, usage, settings, publishing — are documented in [README.md](README.md); read it first and keep it up to date when behavior changes.

## Commands

- `npm run compile` — tsc build to `out/`; used by F5 dev and by tests.
- `npm run esbuild` (alias `npm run build`) — bundles to `out/extension.js`; `vscode:prepublish` minifies that same file for publishing. `main` in `package.json` points at `out/extension.js` — keep the tsc and esbuild outputs on that path.
- `npm run lint` — ESLint over `src/`.
- `npm test` — downloads and launches a real VS Code instance via `@vscode/test-electron`. It is an integration test, not a unit-test runner, and needs a display.

## Conventions and gotchas

- All extension code lives in `src/extension.ts`.
- Grammar source is `abc.tmGrammar.tmLanguage.yml`; `abc.tmGrammar.json` is generated from it — edit the YAML, not the JSON.
- Changelog is `CHANGELOG.org` (Org format, not Markdown). Bump the version in `package.json` when releasing.
- The abcjs library is loaded from a CDN at runtime, not bundled with the extension.
- Publishing: `npx vsce package`, then upload the .vsix from the Marketplace publisher page (see README). `publish.cmd` and `npm run publish` are deprecated (PAT-based).
- Files must use LF line endings for sheet-to-code offsets to match (see README "Known Issues").

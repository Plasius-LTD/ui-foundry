# Changelog

All notable changes to this project will be documented in this file.

The format is based on **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)**, and this project adheres to **[Semantic Versioning](https://semver.org/spec/v2.0.0.html)**.

---

## [Unreleased]

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.5] - 2026-12-27

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Show how to connect a labelled FoundryButton to a save handler.

- **Security**
  - (placeholder)

## [0.1.4] - 2026-12-13

- Refresh verified published Plasius dependency baselines (2026-12-13).

- Refresh supported npm dependencies and verified Plasius baselines (weekly maintenance, 2026-12-13).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.3] - 2026-12-06

- Refresh verified published Plasius dependency baselines (2026-12-06).

- Refresh supported npm dependencies and verified Plasius baselines (weekly maintenance, 2026-12-06).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.2] - 2026-11-22

- Consume the verified UI Foundry core security release 0.1.5.

- Refresh supported build/test dependencies and transitive security resolutions for the weekly npm rollout.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.1] - 2026-09-28

- Refresh the core package baseline to verified npm version 0.1.4.

- Refresh supported npm dependencies and published Plasius package baselines.

- **Added**
  - Added package-local rendering, interaction, and accessibility coverage for `FoundryStack` and `FoundryButton`.
  - Added `FoundryPane`, `FoundryLedger`, `FoundryLog`, `FoundryMissionSummary`, and `FoundryMccPanel` for Player System-focused interface surfaces.

- **Changed**
  - Align ESM entry points to `dist/index.js` alongside CJS output in `dist/index.cjs`.

- **Fixed**
  - (placeholder)

- **Security**
  - Removed the unused production `vite` dependency so published packages no longer pull vulnerable dev tooling into consumer installs.

---

## Release process (maintainers)

1. Update `CHANGELOG.md` under **Unreleased** with user-visible changes.
2. Bump version in `package.json` following SemVer (major/minor/patch).
3. Move entries from **Unreleased** to a new version section with the current date.
4. Tag the release in Git (`vX.Y.Z`) and push tags.
5. Publish to npm (via CI/CD or `npm publish`).

> Tip: Use Conventional Commits in PR titles/bodies to make changelog updates easier.

---

[Unreleased]: https://github.com/Plasius-LTD/ui-foundry/compare/ui-foundry-components-v0.1.5...HEAD
[0.1.1]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-components-v0.1.1
[0.1.2]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-components-v0.1.2
[0.1.3]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-components-v0.1.3
[0.1.4]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-components-v0.1.4
[0.1.5]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-components-v0.1.5

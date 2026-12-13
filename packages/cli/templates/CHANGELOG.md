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

## [0.1.4] - 2026-12-13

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

- Refresh supported npm dependencies and published Plasius package baselines.

- **Added**
  - (placeholder)

- **Changed**
  - Publish dual ESM/CJS CLI outputs with `main`/`module` metadata and export map.

- **Fixed**
  - (placeholder)

- **Security**
  - Updated template Handlebars and Picomatch resolution to patched versions for generated-project audit hygiene.

---

## Release process (maintainers)

1. Update `CHANGELOG.md` under **Unreleased** with user-visible changes.
2. Bump version in `package.json` following SemVer (major/minor/patch).
3. Move entries from **Unreleased** to a new version section with the current date.
4. Tag the release in Git (`vX.Y.Z`) and push tags.
5. Publish to npm (via CI/CD or `npm publish`).

> Tip: Use Conventional Commits in PR titles/bodies to make changelog updates easier.

---

[Unreleased]: https://github.com/Plasius-LTD/ui-foundry/compare/ui-foundry-cli-v0.1.4...HEAD
[0.1.1]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-cli-v0.1.1
[0.1.2]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-cli-v0.1.2
[0.1.3]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-cli-v0.1.3
[0.1.4]: https://github.com/Plasius-LTD/ui-foundry/releases/tag/ui-foundry-cli-v0.1.4

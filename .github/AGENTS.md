## Purpose

- own repository release automation.

## Ownership

- `.github/workflows/release.yml` builds and publishes tagged application releases.

## Local Contracts

- The workflow runs for tags matching `v*.*.*` and builds on macOS, Windows, and Ubuntu.
- Each job checks out the repository, installs Bun and dependencies, then runs `bun run package` with `GITHUB_TOKEN` supplied from `secrets.MY_PERSONAL_TOKEN`.

## Work Guidance


## Verification

- The release workflow is the configured verification and publishing path for version tags.

## Child DOX Index

- none.

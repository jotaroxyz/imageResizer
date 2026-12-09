## Purpose

- own repository release automation.

## Ownership

- `.github/workflows/release.yml` builds exact platform artifacts on dedicated runners and publishes one GitHub release with generated notes using the `jotaroxyz` release token.

## Local Contracts

- The workflow runs for tags matching `v*.*.*`.
- Build jobs create, but do not publish, the Linux x86_64 AppImage, macOS arm64 DMG and blockmap, and Windows x64 MSI and portable executable.
- The release job verifies the five expected assets and the authenticated publisher before creating the release.
- The release job uses `secrets.MY_PERSONAL_TOKEN`; that token must belong to `jotaroxyz` and have permission to create releases and upload assets.

## Work Guidance


## Verification

- The release workflow is the configured verification and publishing path for version tags.

## Child DOX Index

- none.

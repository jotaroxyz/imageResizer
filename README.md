<div align="right" position="absolute">

[![](https://img.shields.io/github/downloads/jotaroxyz/imageResizer/total?style=for-the-badge&logo=github)](https://github.com/jotaroxyz/imageResizer/releases/latest)
[![](https://img.shields.io/github/v/release/jotaroxyz/imageResizer?style=for-the-badge&logo=github)](https://github.com/jotaroxyz/imageResizer/releases/latest/)

</div>

<div align="center">

# Image Resizer

> **Archived:** This repository is no longer maintained and is kept for reference only. It may contain known bugs, outdated dependencies, and unsupported behavior. No further fixes, releases, security updates, or support should be expected. Use the code and any released binaries at your own risk.

</div>

Image Resizer is a desktop application for resizing PNG and JPEG images locally. It provides a simple Electron interface for choosing an image, reviewing its metadata, setting output dimensions, and saving a resized copy without replacing the source file.

## Features

- Runs locally with no upload or account required.
- Displays the selected image's preview, file type, dimensions, aspect ratio, orientation, and size.
- Supports PNG and JPEG input.
- Saves resized images as PNG, JPEG, or WebP.
- Provides 1:1, 4:3, 16:9, and original-aspect-ratio presets.
- Preserves the original image and opens the output location after saving.

## Installation

Prebuilt packages are available on the [latest release](https://github.com/jotaroxyz/imageResizer/releases/latest):

- **Windows:** portable executable or MSI installer
- **macOS:** DMG
- **Linux:** AppImage

Download the package for your operating system and launch it. The repository is archived, so released binaries and their dependencies are unsupported.

## Usage

1. Launch Image Resizer.
2. Select a PNG or JPEG image.
3. Review the image details and enter the desired width and height.
4. Optionally choose a preset or lock the dimensions to a square.
5. Select **Resize**, choose an output path, and save the new image.

## Development

### Requirements

- [Bun](https://bun.sh/)
- A desktop environment supported by [Electron](https://www.electronjs.org/)

### Setup

```sh
bun install
```

Start the development application with:

```sh
bun run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite renderer, Electron TypeScript watcher, and desktop app. |
| `bun run build` | Type-check and build the renderer and Electron application. |
| `bun test` | Run the test suite. |
| `bun run package` | Build and package for the current platform. |
| `bun run package:win` | Build Windows packages. |
| `bun run package:mac` | Build the macOS package. |
| `bun run package:linux` | Build the Linux package. |

## Project structure

- `src/react/` — React renderer, UI layers, state, and image utilities.
- `src/electron/` — Electron main process, preload bridge, window management, and image processing.
- `.github/workflows/release.yml` — tagged multi-platform release workflow.

The application uses React, TypeScript, Vite, Electron, Mantine, Jotai, and Sharp.

## Contributing and legal information

This repository is archived. Existing project guidance is available in [CONTRIBUTING.md](./CONTRIBUTING.md), and additional legal notices are available in [NOTICE.md](./NOTICE.md).

Image Resizer is distributed under the [GNU General Public License v3.0](./LICENSE).

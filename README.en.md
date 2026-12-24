<div align="center">

<img src="public/logo.svg" width="96" alt="">

# DavinciHUB

**Discover a different side of your device.**

Alternative operating systems for the Xiaomi Mi 9T (`davinci`) in one portal.<br>
Systems, documentation, downloads and an installer — with honest hardware statuses, in two languages.

[**Website**](https://flinchiks6.github.io/davincihub/en/) · [Systems](#systems) · [Wiki](#wiki) · [Local development](#local-development) · [For developers](#for-developers) · [Русский](README.md)

<picture>
  <img src="public/images/phone-hero.webp" width="640" alt="DavinciHUB: a pearl-white Xiaomi Mi 9T with a pop-up camera">
</picture>

</div>

## Systems

| | Family | Desktop | Status |
| --- | --- | --- | --- |
| **[Ubuntu-Davinci](https://github.com/flinchiks6/Ubuntu-Davinci)**<br>Ubuntu 24.04 LTS, ARM64 | Linux | GNOME | available |
| **[Arch-Davinci](https://github.com/flinchiks6/Arch-Davinci)**<br>Arch Linux ARM, ARM64 | Linux | KDE Plasma | available, experimental build |

Android ROMs and alternative OSes are planned: there are no verified builds from these families yet, so the site does not present them as available.

Both 0.1.0 systems are built for phones with a Samsung display. The Visionox display variant needs an image with another device tree.

> [!WARNING]
> Installation erases Android and all data on the phone. The Xiaomi bootloader is never modified, so Fastboot stays available and you can return to Android by flashing a stock fastboot ROM.

## How it looks

| Ubuntu-Davinci | Arch-Davinci |
| --- | --- |
| <img src="public/images/phone-ubuntu.webp" width="300" alt="Xiaomi Mi 9T with orange Ubuntu accents"> | <img src="public/images/phone-arch.webp" width="300" alt="Xiaomi Mi 9T with blue Arch Linux reflections"> |

The white crystalline Mi 9T across the site is one and the same art object: a bezel-less display with no notch and no punch-hole, and a pop-up selfie camera. Orange stands for Ubuntu with GNOME, blue for Arch Linux with KDE Plasma. The interface is dark, in English and Russian.

## Capabilities

**Verifiable downloads.** Links lead only to official GitHub releases. DavinciHUB Installer checks the archive against the `SHA256SUMS` checksums and verifies the phone before writing.

**Compatibility first.** The `davinci` model, Samsung display, unlocked bootloader and free space in the partitions are verified before anything is written to the phone.

**Honest statuses.** What works, what works partially and what nobody has verified yet — hardware status tables on the system pages and in the Wiki. For example, the screen must not be turned off in Ubuntu-Davinci 0.1.0, and auto-rotation does not work in Arch-Davinci 0.1.0.

**Way back is open.** The Xiaomi bootloader is never modified: Fastboot remains available after Linux is installed.

## Wiki

Documentation modeled on official Linux distribution portals: article contents, warning and note blocks, commands with one-click copying.

- [Preparing the device](https://flinchiks6.github.io/davincihub/en/wiki/preparation/) — model, display, bootloader, backup.
- [Installing a system](https://flinchiks6.github.io/davincihub/en/wiki/installation/) — via the Installer or manually with fastboot.
- [Returning to Android](https://flinchiks6.github.io/davincihub/en/wiki/recovery/) — back to the stock system.
- [Known issues](https://flinchiks6.github.io/davincihub/en/wiki/troubleshooting/) — limitations of the 0.1.0 releases and diagnostics.

## Local development

You need Node.js 22 and npm. The site is a static Astro project: the build produces a `dist/` folder that any static server can host.

```bash
npm install
npm run dev        # development: http://localhost:4321/davincihub/
npm run build      # production build into dist/
npm run preview    # preview of the built site
```

The Russian version lives at the root (`src/pages/`), the English one under `src/pages/en/`. The RU / EN switcher in the header leads to the same page in the other language.

## For developers

Stack: Astro 5, Tailwind CSS 4, GSAP and Lenis (home page only), the Geist font, Astro ClientRouter transitions. No React, no server rendering — everything builds to static files for GitHub Pages.

| Directory | Contents |
| --- | --- |
| `src/i18n/content.ts` | RU/EN texts, system data, release links |
| `src/i18n/wiki.ts` | Wiki articles: headings, paragraphs, code, warnings |
| `src/components/pages/` | pages: home, systems, downloads, Wiki |
| `src/layouts/` | shell, header and footer, GSAP animations |
| `public/images/` | Xiaomi Mi 9T art: home, Ubuntu, Arch |
| `public/logo.svg` | the DavinciHUB icon — a phone with the letter D, in the same family as the Installer logo |

<details>
<summary><b>How the languages work</b></summary>

Routes: `/` is Russian, `/en/` is English (`prefixDefaultLocale: false` in `astro.config.mjs`). Thin wrappers in `src/pages/` and `src/pages/en/` pass `lang` to the shared components in `src/components/pages/`, and all text comes from `src/i18n/`. To add a page, create a page component, two RU/EN wrappers and entries in `content.ts` — the language switcher picks up the URL automatically.

</details>

<details>
<summary><b>Deploying to GitHub Pages</b></summary>

A push to `main` runs the [Deploy DavinciHUB](.github/workflows/deploy.yml) workflow: it sets up Node.js 22, runs `npm install` and `npm run build`, and publishes `dist/` with `actions/deploy-pages`. A local build gives the same result — just serve the contents of `dist/` from any static host, respecting the `/davincihub` base path.

</details>

<details>
<summary><b>Related repositories</b></summary>

- [DavinciHUB Installer](https://github.com/flinchiks6/davincihub-installer/releases/latest) — a desktop installer for Windows and Linux: it downloads the image, verifies the archive and the phone, and writes the system with fastboot.
- [Ubuntu-Davinci](https://github.com/flinchiks6/Ubuntu-Davinci/releases/tag/ubuntu-gnome-0.1.0) — Ubuntu 24.04 LTS with GNOME, release 0.1.0.
- [Arch-Davinci](https://github.com/flinchiks6/Arch-Davinci/releases/tag/arch-davinci-0.1.0) — Arch Linux ARM with KDE Plasma, release 0.1.0.

</details>

## Limitations

- The site installs nothing by itself: writing a system to the phone is done by DavinciHUB Installer or fastboot manually.
- Compatibility and hardware status data mirror the system repositories' READMEs; when a build is updated, the tables on the site must be updated with it.
- The site is static: Wiki search is just article navigation, with no server-side search.

> [!NOTE]
> This is an independent project. It is not affiliated with or endorsed by Xiaomi, Canonical or the Ubuntu authors, or the authors of Arch Linux, Arch Linux ARM and KDE. Names and logos belong to their respective owners.

<div align="center"><sub>Made for Mi 9T</sub></div>

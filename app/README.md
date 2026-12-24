# Maikers app assets

Platform launch and store artwork for the Maikers Android app. The canonical parent-brand sources remain
in [`../identity/`](../identity/README.md): use `identity/png/maikers-logo-1024.png` for the app icon,
`identity/svg/maikers-icon-adaptive-foreground.svg` for the adaptive-icon master, and
`identity/png/favicon-48.png` for the web icon.

This folder stores the exact platform exports and store compositions that are derived from those masters.

| File | Dimensions | Use |
| --- | --- | --- |
| [`platform/android-adaptive-icon-1024.png`](./platform/android-adaptive-icon-1024.png) | 1024 x 1024 | Android adaptive-icon foreground; place over flat ink `#0A0A0C` and keep the 77% safe zone |
| [`platform/splash-1284x2778.png`](./platform/splash-1284x2778.png) | 1284 x 2778 | Splash screen with the stacked Open World lockup on ink |
| [`store/icon-512.png`](./store/icon-512.png) | 512 x 512 | Opaque store listing icon |
| [`store/banner-1200x600.png`](./store/banner-1200x600.png) | 1200 x 600 | Store listing banner |
| [`store/bold/`](./store/bold/) | 5 PNGs | Alternative BOLD promotion set: dApp Store banner and feature graphic plus square, landscape, and story social cards |

The BOLD promotion set is described by [`store/bold/manifest.json`](./store/bold/manifest.json). It uses
the eight BOLD leader tokens `163, 428, 706, 779, 911, 1642, 1670, 1721` and the parent lockup. Keep
`Made with AI, human-driven.` beside any public use.

Store screenshots are release evidence, not brand assets: capture and update them with the app release
they depict so they never preserve stale UI or collection art.

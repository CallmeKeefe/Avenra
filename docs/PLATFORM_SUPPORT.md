# Platform support and installation

**Status:** web/PWA support only; native applications are not part of the current release.
**Application:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app)
**Repository baseline:** `main` at `8e1796397da6bda1cf4e110c13ee291fadc05fcb` (29 December 2026).

## What is available

Avenra is a responsive Next.js web application. The App Router includes `src/app/manifest.ts`, which declares the app name, launch URL, standalone display mode, theme colours, and SVG app icon.

This enables browser-based PWA installation where the browser and operating system support it. It does **not** mean Avenra has been packaged as a native application.

| Platform | Current delivery | Installation route | Native package |
|---|---|---|---|
| iPhone / iPad | Web app; Safari home-screen web app | Safari → Share → Add to Home Screen. Enable “Open as Web App” when the option is shown. | No iOS app / `.ipa` |
| Android | Web app; browser-based PWA installation | Chrome → menu → Install app or Add to Home screen. The exact label depends on browser version and installability. | No Android app / `.apk` |
| macOS | Web app; browser installation where offered | Chrome/Edge: use the install control in the address bar or browser menu. Safari 17 or later may offer File → Add to Dock. | No signed `.dmg` / `.pkg` |
| Windows | Web app; browser installation where offered | Edge: menu → Apps → Install this site as an app. Chrome: use the install control or menu → Cast, save, and share → Install page as app. | No `.exe` / `.msix` |
| Linux | Web app in a supported browser | Open the production URL in Chrome or Edge; install only if the browser offers the option. | No native package |

Browser menu names and availability change across versions. If an install option is absent, use Avenra directly in the browser; do not download an unofficial installer.

## Browser compatibility

Next.js documents support for current-generation Chrome 111+, Edge 111+, Firefox 111+, and Safari 16.4+. This is the framework's browser baseline, **not** a claim that Avenra has passed device-level QA on every browser or operating-system release.

For the latest browser baseline, see the [Next.js supported browsers documentation](https://nextjs.org/docs/architecture/supported-browsers).

## Important limitations

- **No native binaries:** the repository does not contain Xcode, Android Studio, Tauri, Electron, or other native packaging projects.
- **No app-store release:** there are no verified Apple App Store, Google Play, Microsoft Store, or Mac App Store listings.
- **No offline mode:** a PWA manifest is present, but the audited source tree does not include a service worker or an offline data strategy. Do not promise offline access.
- **Temporary sessions:** learning sessions are held in memory in the current V1 implementation. Reloading or closing the page can discard them.
- **No model installer in V1:** the Model Library's download control is deliberately disabled. Do not present it as a model downloader.
- **Permissions:** microphone, camera, and screen capture depend on browser support, a secure HTTPS context, and explicit user permission. Browser capture previews are not equivalent to an AI-powered live session.
- **Install is not verification:** a browser showing an install option does not establish that every workflow, permission, or screen works correctly on that device.

## Verification record

The repository source was inspected for the manifest, app metadata, platform packaging projects, service-worker files, and model-download controls.

| Check | Result | Evidence / next step |
|---|---|---|
| Next.js PWA manifest source | Present | `src/app/manifest.ts` |
| Standalone display mode | Declared | `display: 'standalone'` in the manifest |
| SVG app icon | Present | `public/brand/avenra-app-icon.svg` |
| Native iOS / Android / desktop projects | Not present in audited tree | No native packaging claim |
| Service worker / offline cache | Not present in audited tree | Offline use is not supported or claimed |
| Real device installation | Not tested in this audit | Verify on physical iPhone/iPad, Android, macOS, and Windows devices |
| App Store / Play Store package | Not available | No store distribution claim |
| Model download lifecycle | Disabled in V1 | No download/progress/install claim |

A release test should record the device model, OS version, browser/version, install route, launch behavior, viewport/responsive behavior, permissions, and any defects. Do not change a row to “passed” until that exact test has been performed.

## Future native-app decision

Native apps should be treated as separate deliverables with their own platform-specific UX, accessibility, permission, storage, privacy, signing, update, and release processes. Before starting that work, approve a product decision, choose the packaging technology, define data retention and offline behavior, and test on real devices. Do not create empty platform folders merely to make the repository appear cross-platform.

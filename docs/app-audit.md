# Application Audit

## Verified Scope

- Static import graph from `src/main.jsx`: 35 reachable JavaScript/JSX modules.
- Checks: undefined identifiers, duplicate object keys, unreachable statements, and React hook ordering.
- 16 automated tests passed: guest landing, guest login notice, startup fallback, theme contrast/aliases, and quick-request concurrency/quota handling.
- Production Vite build passed. The main JavaScript bundle is still large (about 1.68 MB before gzip); performance profiling and code splitting remain follow-up work.
- These checks are not an end-to-end test of every screen or button.

## Fixed

- Missing CV email builder import and PDF section color constant.
- Missing Firebase package-stat synchronization import in paid order tracking.
- Undefined support email and WhatsApp references in order/provider flows.
- Provider submission now receives the existing email sender from App.
- Favorites office navigation no longer references an undefined office collection.
- Account creation from the guest links notice uses the correct signup screen identifier.
- Duplicate guide category background keys removed.
- Repeated quick-request taps cannot start concurrent submissions.
- Server quota rejection removes the tentative local request, shows the quota notice, and does not open WhatsApp.
- Quota notice fallback matches the 30-day request window.

## Remaining Verification

- No Android phone/emulator was connected during this audit. Native taps, hardware back, keyboard/safe areas, Google sign-in, push delivery with the app closed, WhatsApp handoff, and native file sharing still need device testing.
- Interactive browser inspection was unavailable because the browser automation connection timed out.
- No live payments, production orders, notification broadcasts, or Firebase data changes were made for testing. Firebase permissions, network failure recovery, receipts, and cross-device behavior need controlled integration tests.
- A native APK/AAB was not produced. The previous Gradle build is blocked by a missing global Gradle Groovy cache metadata file; web build success does not resolve that native build issue.
- Seven currently unreferenced extracted component files still contain static errors. They are listed separately in `reports/app-audit.json` and should not be reconnected without repair.
- The existing request quota is a rolling 30-day policy; this audit does not establish a global per-account monthly quota across devices.

## Repeatable Checks

```sh
npm run check:app
npm test
npm run build
npx cap copy android
```

The machine-readable static findings are in `reports/app-audit.json`. Passing these checks is necessary but is not a claim that every user workflow has been tested on Android.

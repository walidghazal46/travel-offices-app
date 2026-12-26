# Application Audit

## Latest Verification

- 43 automated regression tests passed with no failures.
- Static import graph: 37 reachable JavaScript/JSX modules, zero findings under configured checks.
- Actual Chrome guest UI suite: 25 checks passed, zero failures and zero uncaught JavaScript errors. See `reports/functional-audit/results.json`.
- Supplemental office search, keyboard details, locked-office login and offline settings: 4 passed, zero failures and zero uncaught JavaScript errors. Recorded separately in `reports/functional-audit/results-office-.json`. Total interactive checks: 29 passed. Earlier attempts had ambiguous selectors and short timeouts, corrected before the successful rerun.
- Production Vite build and Capacitor asset synchronization passed.
- Android debug build passed: `android/app/build/outputs/apk/debug/app-debug.apk`, version `1.0.0.46` (46), application ID `com.travel.offices`. This is not a signed store release.

### Latest Fixes

- Correct UAE flag, privacy text contrast, HTTPS YouTube URL and Vite watcher exclusions for generated Android/report files.
- Backend and rule admin allowlists aligned with the disabled-admin policy. Disabled accounts cannot use stale stored admin roles; email-based admin authorization requires verified email.
- Firestore profile rules prevent non-admin users from creating privileged roles or changing their own role. These are source changes with static regression checks, not deployed or emulator-verified rules.

### Current Limitations

- IMPORTANT: updated Cloud Functions, Firestore rules and Storage rules still require deployment and controlled integration tests. Local source changes do not fix production authorization. Existing privileged profiles should be reviewed.
- No Android phone/emulator was attached. Installation, native navigation, hardware back, OAuth, push, WhatsApp handoff and file sharing remain unverified on-device.
- A supplemental guest run logged Firebase `Missing or insufficient permissions` while fetching CV orders, without a UI crash. Authenticated order queries and deployed rules require integration testing.
- The advertising script failed DNS resolution in this environment; ad delivery is unverified. Intentional offline tests also produced expected network errors.
- No real orders, messages, payments, password resets, notification broadcasts or production deletions were performed.
- Main bundle remains large: about 1.79 MB before gzip, 431 KB gzip. Seven unused prototype components still have static findings. Request quota remains device-based over a rolling 30-day window.
- Passing results are not a 100% coverage or production-readiness guarantee.

The older audit below is retained as historical context; the latest results above supersede its build/browser availability statements.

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

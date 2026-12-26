# TrustedOffices 1.0.0.47

- Android version code: 47 (previous: 46).
- Android version name and settings footer: 1.0.0.47.
- Application ID preserved: com.travel.offices.
- Production web build passed; 44 automated tests passed.
- Release AAB build passed (`:app:bundleRelease --offline --no-daemon`). Output: `android/app/build/outputs/bundle/release/app-release.aab`.

## Upload Prerequisites

- android/keystore.properties was absent when this release was prepared. A bundle built without that configuration is unsigned and cannot be uploaded directly to Google Play. Sign with the existing application's upload key, not a newly generated replacement key.
- The store's highest previously uploaded version code must be below 47. Store history was not available locally.
- Deploy and integration-test the authorization fixes in Cloud Functions, Firestore rules and Storage rules before rolling out this release. See docs/app-audit.md for unresolved integration/device verification.
- No store upload or production backend deployment is performed by building this release.

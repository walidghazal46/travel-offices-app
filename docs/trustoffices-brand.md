# TrustedOffices Identity

Approved identity: the centered vertical lockup, with the doorway/check symbol above TrustedOffices and the Arabic descriptor "دليل المكاتب الموثوقة" below.

## Assets

- `src/assets/trustoffices-brand-source.png`: untouched approved artwork.
- `src/assets/trustoffices-brand.png`: production export with presentation whitespace removed; artwork is not redrawn.
- `src/assets/trustoffices-icon-source.png`: symbol-only launcher variant.
- `scripts/build-brand-assets.ps1`: reproducible browser and Android density exports.
- `src/theme.js`: accessible forest-green actions, navy text, white/light neutral surfaces, and matching dark-mode tokens.

Marketing message: قبل ما تسافر، اعرف هتسافر مع مين.

## Preservation

The Android package remains `com.travel.offices`. Existing Firebase configuration, authentication, stored requests, pricing, legal-policy substance and version settings are not changed by this identity update.

Existing configured `trustedoffices.org` URLs are retained. The user's ownership statement about a TrustedOffices domain does not specify a domain suffix, so no DNS, canonical-host or external-service migration is attempted.

This applies the approved visual identity locally. It is not a trademark clearance, domain registration, Firebase deployment, Play Store publication or signed APK/AAB release. Outbound email sender display names have also been updated in `functions/index.js`; the live backend needs a separate deployment before those changes take effect.

The previous WorkVisa assets/document describe an abandoned concept and are no longer referenced by the app.

## Verification

- 35 automated tests passed, including global spelling consistency, settings actions, Android icon dimensions and theme contrast.
- Production web build passed; Capacitor copy to Android passed.
- Static checks of the 36 reachable modules reported no active findings under the configured audit rules.
- Partial browser captures of sign-in, guest landing and settings were obtained at mobile/desktop sizes. The final full browser smoke run did not complete and was stopped; do not interpret these captures as full device coverage.
- An offline debug APK build was attempted but stopped after no further build progress. No new APK/AAB is claimed. Existing output files may predate this branding change.

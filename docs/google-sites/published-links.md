# TrustedOffices Public Policy Pages

- Privacy policy: https://sites.google.com/view/trustedoffices/privacy-policy
- Account and data deletion: https://sites.google.com/view/trustedoffices/delete-account

Both published pages were opened successfully in a fresh Chrome Incognito window without signing in. The privacy page displayed the Arabic/English disclosures including Firebase, advertising and deletion. The deletion page displayed the instructions and a request button linking to `mailto:walidghazal46@gmail.com?subject=Delete%20TrustedOffices%20account`. No deletion request email was sent.

The Google Sites editor is under the user's existing account. The pages were already published when the final publication check began; their live state was verified, not assumed from the editor preview.

## Remaining Integration

The app's privacy/deletion actions and settings footer now use these verified URLs. The web app was rebuilt and synchronized with Android using `capacitor sync android`; the existing prebuilt AAB was not rebuilt in that synchronization step. Build a fresh package from Android Studio before distribution.

Set these URLs in the appropriate Play Console privacy/deletion fields. This work does not update Play Console declarations, backend deletion behavior or Firebase permissions, and does not guarantee review approval.

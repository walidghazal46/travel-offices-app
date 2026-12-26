# TrustedOffices 1.0.0.48 (48)

## Changes

- Independent, non-government status available in the Settings disclaimer accordion (collapsed by default) and before service consent, in Arabic and English. The top-of-screen paragraph was removed at the user's request.
- Removed guaranteed interview/employment promises, unsupported quality/expert claims and perpetual one-week urgency wording.
- Expanded in-app privacy disclosures for account data, requests, CVs, uploaded files/receipts, installation identifiers, notifications, public reviews, Firebase, advertising and WhatsApp.
- Public privacy HTML and its directory alias generated from the same bilingual source. Added an account/data deletion request page. Google Sites copy drafts are in `docs/google-sites`.
- Removed unsubstantiated public-about-page statistics and blanket verification claims.
- Same application ID: `com.travel.offices`. Version code/name and visible footer updated to 48 / 1.0.0.48.

## Verification

- 47 regression tests passed. Static configured checks: 38 reachable modules, no active findings.
- Full guest UI suite: 29 passed before the final disclaimer relocation. Targeted policy/layout suite after relocation: 8 passed, including the settings accordion default/open/close states and absence of a landing banner, with no uncaught JavaScript errors.
- Production web build and final `:app:bundleRelease` passed. Android merged manifest reports versionCode 48 / versionName 1.0.0.48.
- Bundle web index, main script and privacy page were checked against current build/source outputs. The bundle contains the settings disclaimer and does not contain the removed top-banner marker.
- Delivery file: `reports/releases/TrustedOffices-1.0.0.48-unsigned.aab`. This does not imply store readiness; see the remaining prerequisites below.

## Before Resubmission

- Obtain Google's detailed rejection email/screenshots and check the exact affected store text, assets or screen. These changes address observed risks; they do not establish the precise rejection reason or guarantee approval.
- Google Sites privacy/deletion pages are now published and were verified in an unsigned-in Incognito window. Verified URLs and remaining integration are recorded in `docs/google-sites/published-links.md`.
- App links now use the verified Google Sites privacy/deletion URLs. Web build and `capacitor sync android` passed, with 48 regression tests passing. Build a fresh package from the synchronized Android Studio project: the previously delivered AAB predates this link update. Update Play Console privacy/deletion fields and align Data safety, listing and screenshots with actual behavior.
- Confirm the operator's actual retention periods, exceptions and deletion handling. In-app deletion currently records `pending_deletion` and signs out; it does not itself prove permanent removal from Firebase Authentication, files or related records. A completed, verified deletion process remains necessary, including manual support handling if used.
- Verify production rules/functions deployment and integration issues noted in `docs/app-audit.md`; local edits do not deploy backend fixes.
- The release bundle requires the existing upload-key signature. No keystore configuration was present locally, and no store upload or backend deployment is performed here.

## Suggested Accurate Store Copy

TrustedOffices is an independent directory for browsing office contact details, available license information and user experiences, with CV and job-search assistance described in the selected service. It is not affiliated with any government, does not issue visas or licenses, and does not guarantee employment or approval. Check current office documents with their issuing source before contracting or paying. User reviews express their authors' experiences; directory inclusion is not an endorsement.

تطبيق TrustedOffices دليل مستقل لعرض بيانات التواصل مع المكاتب ومعلومات التراخيص المتاحة وتجارب المستخدمين، مع خدمات إعداد السيرة الذاتية والمساعدة في البحث أو التقديم وفق وصف الخدمة. التطبيق غير تابع لأي جهة حكومية ولا يمثلها، ولا يصدر تأشيرات أو تراخيص أو يضمن وظيفة أو موافقة. تحقق من مستندات المكتب لدى مصدرها قبل التعاقد أو الدفع. التقييمات تعبّر عن أصحابها، ووجود المكتب في الدليل ليس اعتمادًا له.

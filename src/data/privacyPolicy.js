export const PRIVACY_POLICY_REVISION = '2026-12-25';
export const PRIVACY_POLICY_URL = 'https://sites.google.com/view/trustedoffices/privacy-policy';
export const ACCOUNT_DELETION_URL = 'https://sites.google.com/view/trustedoffices/delete-account';

const policies = {
  ar: [
    { icon:'ℹ️', title:'الجهة المسؤولة والتواصل', points:[
      'TrustedOffices دليل مستقل لمعلومات المكاتب وخدمات الطلبات، وليس جهة حكومية ولا يمثل أي جهة حكومية. معرّف التطبيق: com.travel.offices.',
      'لاستفسارات الخصوصية وطلبات الوصول أو التصحيح أو الحذف: walidghazal46@gmail.com.',
    ] },
    { icon:'🗂️', title:'البيانات التي نعالجها', points:[
      'بيانات الحساب: الاسم والبريد الإلكتروني ورقم الهاتف عند تقديمه وصورة الحساب وبيانات المصادقة التي يتيحها Google عند اختيار الدخول به.',
      'بيانات الخدمة: وسائل التواصل وتفاصيل الطلب وكود المتابعة وبيانات السيرة الذاتية والمستندات أو إيصال التحويل الذي تختار رفعه. لا ترسل مستندات غير مطلوبة.',
      'التقييمات والتعليقات واسم العرض قد تظهر للمستخدمين الآخرين؛ لا تكتب بيانات حساسة في تقييم عام.',
      'معرّف تثبيت محفوظ محليًا لحدود الطلبات ومنع الإساءة، وتفضيلات اللغة والمظهر والمفضلة، ورمز الإشعارات عند تفعيلها. قد تعالج الخدمات التقنية معلومات الجهاز والاتصال وسجلات الأخطاء.',
    ] },
    { icon:'⚙️', title:'الاستخدام والتخزين', points:[
      'نستخدم البيانات لتسجيل الدخول وحفظ الطلبات ومتابعتها والتواصل بشأنها وإدارة التقييمات ومنع إساءة الاستخدام.',
      'نستخدم Google Firebase للمصادقة وقواعد البيانات وتخزين الملفات والإشعارات. تُحفظ بعض التفضيلات ونسخ الطلبات محليًا على جهازك.',
      'يمكنك رفض الإشعارات أو إيقافها من إعدادات الجهاز. حذف التطبيق لا يحذف حسابك أو البيانات المحفوظة على الخادم.',
    ] },
    { icon:'🤝', title:'مشاركة البيانات والخدمات الخارجية', points:[
      'عند اختيار المتابعة عبر واتساب، تظهر رسالة بتفاصيل الخدمة وكود الطلب وبيانات التواصل المتاحة لتراجعها قبل إرسالها إلى الدعم. يخضع واتساب لسياسة الخصوصية الخاصة به.',
      'يستطيع مسؤولو الخدمة المخوّلون ومزودو الاستضافة والمراسلة معالجة بيانات الطلب اللازمة لتنفيذه ومتابعته. وقد نشارك بيانات استجابة لطلب قانوني واجب التنفيذ. لا نبيع بيانات الحساب أو المستندات التي ترسلها.',
      'روابط المكاتب والخرائط والمواقع الخارجية تخضع لسياسات مشغليها، وليست خدمات حكومية يقدمها التطبيق.',
    ] },
    { icon:'📢', title:'الإعلانات', points:[
      'يتضمن التطبيق تكامل Google AdMob، وتتضمن نسخة الويب تكامل AdSense. عند عرض الإعلانات قد تعالج Google معرّف الإعلان ومعلومات الجهاز والاتصال وتفاعلات الإعلانات.',
      'تخضع معالجة بيانات الإعلانات لإعدادات الموافقة المتاحة وسياسة Google. يمكنك إدارة تخصيص الإعلانات من إعدادات الجهاز أو حساب Google.',
    ] },
    { icon:'🗑️', title:'الاحتفاظ وطلب الحذف', points:[
      'نحتفظ ببيانات الحساب والطلبات بالقدر اللازم لتقديم الخدمة ومتابعتها وتسوية الشكاوى والالتزامات القانونية. قد تبقى سجلات لازمة لهذه الأغراض بعد طلب الحذف؛ اسأل الدعم عن فئات البيانات المحتفظ بها وسبب الاحتفاظ.',
      'لطلب حذف الحساب والبيانات المرتبطة به: الحساب ثم حذف الحساب، أو راسل walidghazal46@gmail.com بعنوان «حذف حساب TrustedOffices» من بريد الحساب. يمكن طلب حذف بيانات محددة دون حذف الحساب.',
      'إجراء الحذف داخل التطبيق يسجّل طلبًا ولا يعني حذف جميع البيانات فورًا. قد نطلب التحقق من ملكية الحساب. لا ترسل كلمة المرور أو مستندات هوية غير مطلوبة. تواصل مع الدعم أيضًا بخصوص الرسائل المرسلة إلى واتساب.',
    ] },
    { icon:'🔒', title:'الأمان والاختيارات', points:[
      'تستخدم اتصالات Firebase نقلًا مشفرًا وتخضع البيانات لضوابط الوصول؛ لا توجد وسيلة تخزين أو نقل مضمونة بالكامل. يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها عبر البريد الموضح.',
      'الخدمة موجهة للبالغين الباحثين عن معلومات السفر والعمل وليست موجهة للأطفال. تواصل معنا إذا أرسل طفل بياناته.',
      'نحدّث السياسة عند تغير ممارسات البيانات. تنطبق أيضًا سياسات Google وواتساب على استخدام خدماتهما.',
    ] },
  ],
  en: [
    { icon:'ℹ️', title:'App And Contact', points:[
      'TrustedOffices is an independent office directory and service-request app, not affiliated with or representing any government. Android ID: com.travel.offices.',
      'Privacy, access, correction and deletion contact: walidghazal46@gmail.com.',
    ] },
    { icon:'🗂️', title:'Data We Process', points:[
      'Account data: name, email, phone when provided, profile image and authentication information made available by Google when you choose Google sign-in.',
      'Service data: contact details, request details, tracking codes, CV information, documents and transfer receipts you choose to upload. Do not send unnecessary documents.',
      'Reviews, comments and display names may be public. Do not put sensitive data in a public review.',
      'A locally stored installation identifier supports request limits and abuse prevention. We store preferences and a notification token when enabled. Technical providers may process device, connection and error-log data.',
    ] },
    { icon:'⚙️', title:'Use And Storage', points:[
      'Data supports sign-in, request storage and follow-up, communication, reviews and abuse prevention.',
      'Google Firebase provides authentication, databases, file storage and notifications. Some preferences and request copies are stored on your device.',
      'Decline or disable notifications in device settings. Uninstalling does not delete your account or server records.',
    ] },
    { icon:'🤝', title:'Sharing And External Services', points:[
      'WhatsApp continuation opens a message with service details, request code and available contact details for you to review before sending to support. WhatsApp applies its own privacy policy.',
      'Authorized service administrators and hosting or messaging providers may process the request data needed for delivery and follow-up. Data may be disclosed for binding legal requests. We do not sell account data or uploaded documents.',
      'Office websites, maps and external links apply their own policies; they are not government services supplied by the app.',
    ] },
    { icon:'📢', title:'Advertising', points:[
      'The app integrates Google AdMob and the website integrates AdSense. When ads are served, Google may process advertising identifiers, device and connection data and ad interactions.',
      'Advertising processing depends on available consent settings and Google policies. Manage personalization in your device or Google account settings.',
    ] },
    { icon:'🗑️', title:'Retention And Deletion Requests', points:[
      'Account and request data is retained as needed to deliver services, handle complaints and meet legal obligations. Some records may remain for those purposes after a deletion request; contact support for the retained categories and reasons.',
      'Request account and associated-data deletion from Account > Delete account, or email walidghazal46@gmail.com from your account email with subject "Delete TrustedOffices account". You may also request deletion of specific data without deleting the account.',
      'The in-app action records a request, not immediate deletion of every record. Ownership verification may be requested. Never send your password or unnecessary identification. Contact support about messages already sent to WhatsApp too.',
    ] },
    { icon:'🔒', title:'Security And Choices', points:[
      'Firebase connections use encrypted transport and data is subject to access controls. No storage or transmission method is completely secure. Contact the email above to request access, correction or deletion.',
      'The service is intended for adults researching travel and work, not children. Contact us if a child submitted data.',
      'We revise this policy when data practices change. Google and WhatsApp policies also apply to their services.',
    ] },
  ],
};

export function getPrivacyPolicySections(lang = 'ar') {
  return policies[lang === 'ar' ? 'ar' : 'en'];
}

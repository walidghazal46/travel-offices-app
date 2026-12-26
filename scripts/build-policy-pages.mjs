import { writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { getPrivacyPolicySections, PRIVACY_POLICY_REVISION } from '../src/data/privacyPolicy.js';

const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[character]);
const title = 'TrustedOffices';
const contact = 'walidghazal46@gmail.com';
const shell = (heading, content) => `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(heading)} | ${title}</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f4f9f6;color:#153247;font-family:Tahoma,Arial,sans-serif;line-height:1.9}main{max-width:860px;margin:auto;padding:24px 18px 48px}h1{font-size:25px}h2{font-size:18px;margin-top:28px;color:#096338}p,li{overflow-wrap:anywhere}a{color:#075c36}nav{display:flex;gap:20px;flex-wrap:wrap;border-top:1px solid #bdd8ca;padding-top:16px}section{margin-bottom:28px}</style></head>
<body><main><h1>${escape(heading)} | ${title}</h1><p>آخر مراجعة / Last reviewed: ${PRIVACY_POLICY_REVISION}</p>${content}<nav><a href="/privacy-policy.html">سياسة الخصوصية / Privacy</a><a href="/delete-account.html">حذف الحساب / Delete account</a><a href="mailto:${contact}">${contact}</a></nav></main></body></html>\n`;

let policyContent = '';
let policyMarkdown = `# TrustedOffices — سياسة الخصوصية / Privacy Policy\n\nآخر مراجعة: ${PRIVACY_POLICY_REVISION}\n\n`;
for (const lang of ['ar', 'en']) {
  policyContent += `<section lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`;
  for (const section of getPrivacyPolicySections(lang)) {
    policyContent += `<h2>${escape(section.title)}</h2><ul>${section.points.map(point => `<li>${escape(point)}</li>`).join('')}</ul>`;
    policyMarkdown += `## ${section.title}\n\n${section.points.map(point => `- ${point}`).join('\n')}\n\n`;
  }
  policyContent += '</section>';
}
policyContent += '<p><a href="https://policies.google.com/privacy">Google privacy</a> · <a href="https://firebase.google.com/support/privacy">Firebase privacy</a> · <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp privacy</a></p>';
const policy = shell('سياسة الخصوصية / Privacy Policy', policyContent);
for (const destination of ['public/privacy-policy.html', 'public/privacy-policy/index.html']) writeFileSync(destination, policy);

const deletionAr = [
  'TrustedOffices تطبيق مستقل غير تابع لأي جهة حكومية. يمكنك طلب حذف الحساب والبيانات المرتبطة به دون تثبيت التطبيق من جديد.',
  `راسل ${contact} من البريد المرتبط بحسابك بعنوان «حذف حساب TrustedOffices». اذكر أنك تريد حذف الحساب والبيانات المرتبطة به، أو حدد البيانات التي تريد حذفها فقط.`,
  'يمكنك أيضًا فتح الحساب ثم حذف الحساب داخل التطبيق. الإجراء يسجّل طلب حذف ولا يؤكد اكتمال الحذف فورًا؛ يتولى الدعم مراجعته والتحقق من الملكية عند الحاجة.',
  'يشمل الطلب بيانات الملف الشخصي والطلبات والمستندات والتقييمات المرتبطة بالحساب. قد نحتفظ بسجلات لازمة لتسوية شكاوى أو التزامات قانونية؛ اطلب من الدعم توضيح الفئات المحتفظ بها وسبب الاحتفاظ.',
  'لا ترسل كلمة المرور أو مستندات هوية غير مطلوبة. تواصل مع الدعم أيضًا بخصوص الرسائل التي سبق إرسالها إلى واتساب. حذف التطبيق وحده لا يحذف البيانات على الخادم.',
];
const deletionEn = [
  'TrustedOffices is independent and not affiliated with any government. Request account and associated-data deletion without reinstalling the app.',
  `Email ${contact} from the email associated with your account, using subject "Delete TrustedOffices account". Request deletion of the account and associated data, or specify individual data to delete.`,
  'Alternatively use Account > Delete account in the app. This records a request, not confirmation that all deletion is complete. Support reviews the request and may verify ownership.',
  'The request covers profile data, requests, documents and reviews associated with the account. Records needed for complaints or legal obligations may be retained; ask support for retained categories and reasons.',
  'Never send passwords or unnecessary identification. Contact support about messages already sent to WhatsApp too. Uninstalling does not delete server data.',
];
const emailLink = `mailto:${contact}?subject=${encodeURIComponent('Delete TrustedOffices account')}`;
const deletionContent = `<section><ul>${deletionAr.map(point => `<li>${escape(point)}</li>`).join('')}</ul><a href="${emailLink}">طلب الحذف بالبريد الإلكتروني</a></section><section lang="en" dir="ltr"><ul>${deletionEn.map(point => `<li>${escape(point)}</li>`).join('')}</ul><a href="${emailLink}">Email a deletion request</a></section>`;
mkdirSync('public/delete-account', { recursive:true });
const deletion = shell('طلب حذف الحساب والبيانات / Account And Data Deletion', deletionContent);
for (const destination of ['public/delete-account.html', 'public/delete-account/index.html']) writeFileSync(destination, deletion);
mkdirSync('docs/google-sites', { recursive:true });
writeFileSync('docs/google-sites/privacy-policy.md', policyMarkdown);
writeFileSync('docs/google-sites/delete-account.md', `# TrustedOffices — حذف الحساب والبيانات / Account And Data Deletion\n\n${deletionAr.join('\n\n')}\n\n${deletionEn.join('\n\n')}\n`);
console.log('Generated matching public privacy/deletion pages and Google Sites content drafts. Nothing published.');
for (const name of ['terms', 'contact']) copyFileSync(`public/${name}.html`, `public/${name}/index.html`);

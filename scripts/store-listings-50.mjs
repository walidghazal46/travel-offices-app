import { writeFileSync } from 'node:fs';
import { sourcesFor } from '../src/data/publicSources.js';

const introductions = {
  ar: `المكاتب الموثوقة دليل مستقل لا يتبع أي جهة حكومية ولا يمثلها. لا يقدم خدمات حكومية ولا يصدر تراخيص أو تأشيرات، ولا يضمن وظيفة أو عقد عمل.

ابحث عن مكاتب إلحاق العمالة المصرية بالخارج بالاسم أو برقم الترخيص، وتصفّح المكاتب حسب المحافظة. اعرض العنوان والموقع على الخريطة عند توفرهما.

مصدر أسماء الشركات المصرية وأرقام التراخيص والعناوين في الدليل الأصلي هو موقع وزارة القوى العاملة المصرية (وزارة العمل حاليًا). قد يضيف فريق التطبيق بيانات أو يصححها. يعرض التطبيق أرقام التراخيص والعناوين من قاعدة بيانات الدليل، ولا يستعلم مباشرة عن سريان الترخيص. وجود المكتب في الدليل لا يعني اعتماده. قبل التعاقد أو دفع أي مبلغ، راجع قسم «شركات الحاق العمالة» في صفحة وزارة العمل المصرية أدناه.

روابط الجهات الحكومية حسب الموضوع

تفتح الروابط صفحات خارجية. تنشر وزارة العمل المصرية إرشادات الاستعلام عن تراخيص الشركات. وتنشر الجهات السعودية لوائح العمل ومعلومات الاستقدام. روابط المساعدة والطوارئ المحلية والقيادة باللغة الإنجليزية.`,
  en: `TrustedOffices is an independent directory. It is not affiliated with and does not represent any government. It does not provide government services, issue licenses or visas, or guarantee employment or a contract.

Search Egyptian overseas recruitment agencies by name or license number and browse by governorate. View addresses and map locations where available.

The original Egyptian company names, license numbers and addresses came from the Egyptian Ministry of Manpower website (now the Ministry of Labor). The app team may add or correct entries. License numbers and addresses are stored in the directory. A listing is not a live license check or an endorsement. Before signing a contract or paying, consult the recruitment agencies section of the Egyptian Ministry of Labor page below.

Government resources by topic

External links open the Egyptian ministry's licensing guidance, Saudi labor regulations and recruitment resources, and official travel and emergency guidance. Some resources are in Arabic.`
};
for (const lang of ['ar', 'en']) {
  const text = [introductions[lang], ...sourcesFor(lang).map(({label,url})=>label+'\n'+url)].join('\n\n');
  if (text.length > 4000) throw new Error('Store description too long');
  writeFileSync(new URL('../reports/releases/TrustedOffices-50-'+lang+'.txt',import.meta.url), text+'\n');
  console.log(lang, text.length);
}

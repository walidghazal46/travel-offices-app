export const publicSources = {
  "egypt": {
    "url": "https://www.labour.gov.eg/ar/الخدمات/خدمات-المواطنين/التشغيل-ومعلومات-سوق-العمل/?childId=7317&itemId=7340&tabId=7313",
    "ar": "وزارة العمل المصرية — الترخيص والاستعلام عن شركات إلحاق العمالة",
    "en": "Egyptian Ministry of Labor — agency licensing and verification"
  },
  "rules": {
    "url": "https://www.hrsd.gov.sa/knowledge-centre/labour-education-regulation-and-procedures",
    "ar": "وزارة الموارد البشرية السعودية — لوائح وإجراءات العمل",
    "en": "Saudi HRSD — labor regulations and procedures"
  },
  "law": {
    "url": "https://www.hrsd.gov.sa/sites/default/files/2025-11/labor-law.pdf",
    "ar": "وزارة الموارد البشرية السعودية — نظام العمل (PDF)",
    "en": "Saudi HRSD — Labor Law (PDF)"
  },
  "musaned": {
    "url": "https://musaned.gov.sa/ar/home",
    "ar": "مساند — استقدام العمالة المنزلية في السعودية",
    "en": "Musaned — domestic recruitment in Saudi Arabia"
  },
  "road": {
    "url": "https://www.gov.uk/foreign-travel-advice/saudi-arabia/safety-and-security",
    "ar": "الخارجية البريطانية — القيادة في السعودية (بالإنجليزية)",
    "en": "UK FCDO — road travel in Saudi Arabia"
  },
  "مصر": {
    "url": "https://www.gov.uk/foreign-travel-advice/egypt/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في مصر",
    "en": "Emergency assistance — Egypt (UK FCDO)"
  },
  "المملكة العربية السعودية": {
    "url": "https://www.gov.uk/foreign-travel-advice/saudi-arabia/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في المملكة العربية السعودية",
    "en": "Emergency assistance — Saudi Arabia (UK FCDO)"
  },
  "الإمارات العربية المتحدة": {
    "url": "https://www.gov.uk/foreign-travel-advice/united-arab-emirates/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في الإمارات العربية المتحدة",
    "en": "Emergency assistance — UAE (UK FCDO)"
  },
  "البحرين": {
    "url": "https://www.gov.uk/foreign-travel-advice/bahrain/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في البحرين",
    "en": "Emergency assistance — Bahrain (UK FCDO)"
  },
  "العراق": {
    "url": "https://www.gov.uk/foreign-travel-advice/iraq/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في العراق",
    "en": "Emergency assistance — Iraq (UK FCDO)"
  },
  "ليبيا": {
    "url": "https://www.gov.uk/foreign-travel-advice/libya/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في ليبيا",
    "en": "Emergency assistance — Libya (UK FCDO)"
  },
  "المغرب": {
    "url": "https://www.gov.uk/foreign-travel-advice/morocco/getting-help",
    "ar": "الخارجية البريطانية — الطوارئ في المغرب",
    "en": "Emergency assistance — Morocco (UK FCDO)"
  }
};

export const sourcesFor = lang => Object.values(publicSources).map(item => ({ label: item[lang] || item.en, url: item.url }));

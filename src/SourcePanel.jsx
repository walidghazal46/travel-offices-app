import React from "react";
import { publicSources } from "./data/publicSources";

export default function SourcePanel({ ids, lang, dark, onClose }) {
  const ar = lang === "ar";
  const ink = dark ? "#e6f7ff" : "#123344";
  const card = dark ? "#142d3d" : "#f1f9fb";
  const body = (
    <section dir={ar ? "rtl" : "ltr"} style={{background:card,color:ink,padding:14,borderRadius:16,minWidth:0,lineHeight:1.65,fontSize:13}}>
      {onClose && <button type="button" onClick={onClose} style={{font:"inherit",padding:"8px 16px",borderRadius:10,border:"1px solid currentColor",background:"transparent",color:ink}}>{ar ? "رجوع" : "Back"}</button>}
      <div style={{fontWeight:800,marginBlock:6}}>{ar ? "دليل مستقل لا يمثل أي حكومة" : "Independent directory with no government affiliation"}</div>
      {ids.includes("egypt") && <div>{ar ? "مصدر بيانات الشركات المصرية الأساسية موقع وزارة القوى العاملة المصرية (وزارة العمل حاليًا). رقم الترخيص لا يثبت سريانه. راجع قسم شركات إلحاق العمالة بموقع الوزارة." : "The original Egyptian company records come from Egypt’s Ministry of Manpower (now Ministry of Labor). A listed number does not prove a license is current. Check the ministry’s recruitment agencies section."}</div>}
      {ids.map(id => {
        const item = publicSources[id];
        if (!item) return null;
        return <a key={id} href={item.url} target="_blank" rel="noopener noreferrer" style={{display:"block",paddingBlock:10,color:dark?"#8de6ff":"#075c78",overflowWrap:"anywhere",fontWeight:700}}>
          {item[lang] || item.en} ↗
          <small dir="ltr" style={{display:"block"}}>{new URL(item.url).hostname}</small>
        </a>;
      })}
    </section>
  );
  return onClose ? <div role="dialog" aria-modal="true" aria-label={ar?"مصادر الاستقدام":"Recruitment sources"} style={{position:"fixed",inset:0,background:card,zIndex:9998,overflowY:"auto",padding:"max(20px, env(safe-area-inset-top)) 16px"}}><div style={{maxWidth:650,margin:"auto"}}>{body}</div></div> : body;
}

import React from "react";
import { getAppTheme } from "./theme";

export default function RecruitmentMenu({ dark, lang, onClose, onAllowed, onForbidden }) {
  const arabic = lang === "ar";
  const t = getAppTheme(dark);
  const options = [
    { key: "allowed", icon: "✅", label: arabic ? "المهن المسموح لها" : "Allowed Professions", color: t.success, background: t.successSoft, border: t.successBorder, onClick: onAllowed },
    { key: "forbidden", icon: "🚫", label: arabic ? "المهن غير المسموح لها" : "Forbidden Professions", color: t.danger, background: t.dangerSoft, border: t.dangerBorder, onClick: onForbidden },
  ];

  return (
    <section
      aria-label={arabic ? "الاستقدام" : "Recruitment"}
      dir={arabic ? "rtl" : "ltr"}
      style={{ position: "fixed", inset: 0, zIndex: 9998, overflowY: "auto", background: t.bgGradient, color: t.text, fontFamily: "'Cairo',sans-serif" }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "20px 16px 32px" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, lineHeight: 1.5, margin: 0 }}>{arabic ? "الاستقدام" : "Recruitment"}</h1>
          <button type="button" onClick={onClose} style={{ minHeight: 44, padding: "8px 14px", borderRadius: 8, border: `1px solid ${t.border}`, background: t.cardBg, color: t.text, font: "inherit", cursor: "pointer" }}>
            {arabic ? "رجوع" : "Back"}
          </button>
        </header>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
          {options.map((option) => (
            <button key={option.key} type="button" onClick={option.onClick}
              style={{ minWidth: 0, minHeight: 168, padding: "20px 10px", borderRadius: 8, border: `1.5px solid ${option.border}`, background: option.background, color: option.color, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 16, fontFamily: "inherit", fontSize: 16, fontWeight: 800, lineHeight: 1.8, whiteSpace: "normal", overflowWrap: "anywhere", cursor: "pointer" }}>
              <span aria-hidden="true" style={{ fontSize: 32, lineHeight: 1 }}>{option.icon}</span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

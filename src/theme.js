const shared = {
  onPrimary: "#ffffff",
  primarySolid: "#006b8c",
  primaryDark: "#2d377c",
  primaryGradient: "linear-gradient(125deg, #007397 0%, #006b8c 42%, #2d377c 100%)",
  accentSolid: "#313e80",
  successSolid: "#187047",
  dangerSolid: "#b42336",
  shadowCard: "0 3px 14px rgba(20,40,44,0.07)",
};

// The sign-in screen retains the original navy-and-gold brand treatment.
export const loginTheme = {
  cardBg: "linear-gradient(180deg, #122b63 0%, #0b1f4a 100%)",
  border: "rgba(212,175,55,0.34)",
  surfaceMuted: "rgba(255,255,255,0.06)",
  inputBg: "rgba(255,255,255,0.03)",
  text: "#f8fafc",
  subText: "rgba(255,255,255,0.78)",
  primary: "#e7c55b",
  primarySolid: "linear-gradient(135deg, #e7c55b, #c99a23)",
  onPrimary: "#11244f",
  primaryBorder: "rgba(231,197,91,0.58)",
  primarySoft: "linear-gradient(180deg, rgba(25,55,117,0.98), rgba(11,31,74,0.98))",
  shadowCard: "0 14px 28px rgba(201,154,35,0.24)",
  danger: "#fecaca",
  dangerSoft: "rgba(127,29,29,0.24)",
  success: "#dcfce7",
  successSoft: "rgba(20,83,45,0.24)",
};

export const themes = {
  light: {
    ...shared,
    bg: "#effbfc", cardBg: "#ffffff", cardGlass: "#ffffff", surfaceMuted: "#e8f5f8",
    inputBg: "#f5fbfd", text: "#1c2f50", subText: "#4b637c",
    border: "#c8dee8", primary: "#006782", primarySoft: "#dff4f8", primaryBorder: "#7cbfce",
    accent: "#313e80", accentSoft: "#edf0fc", accentBorder: "#b9c2e8",
    bgGradient: "linear-gradient(160deg, #e3f8fa 0%, #f6fcfe 48%, #edf0fb 100%)",
    cardGradient: "linear-gradient(145deg, #ffffff 0%, #f1fafc 100%)",
    featureGradient: "linear-gradient(125deg, #d1f0f4 0%, #e8f3fc 55%, #e8ecfa 100%)",
    success: "#187047", successSoft: "#eaf6ef", successBorder: "#a9d5ba",
    danger: "#b42336", dangerSoft: "#fff0f1", dangerBorder: "#edb3bc",
    warning: "#855600", warningSoft: "#fff5dc", warningBorder: "#e1c57a",
    info: "#245b91", infoSoft: "#edf4fb", infoBorder: "#b6cee5",
    headerBg: "rgba(255,255,255,0.96)", navBg: "rgba(255,255,255,0.97)",
    shadowCard: "0 4px 16px rgba(24,67,103,0.08)",
  },
  dark: {
    ...shared,
    bg: "#141c31", cardBg: "#1e2b43", cardGlass: "#1e2b43", surfaceMuted: "#273953",
    inputBg: "#18263c", text: "#edf8fc", subText: "#b3c9df",
    border: "#4b6381", primary: "#8bdae8", primarySoft: "#203e54", primaryBorder: "#508fa4",
    accent: "#c1cafa", accentSoft: "#30385b", accentBorder: "#7784b7",
    bgGradient: "linear-gradient(160deg, #142c3a 0%, #141c31 55%, #202541 100%)",
    cardGradient: "linear-gradient(145deg, #24374d 0%, #1e2b43 100%)",
    featureGradient: "linear-gradient(125deg, #164356 0%, #223c5c 55%, #30365e 100%)",
    success: "#8ad9ac", successSoft: "#223d2f", successBorder: "#507c61",
    danger: "#ffabb5", dangerSoft: "#452a31", dangerBorder: "#9b636d",
    warning: "#efce83", warningSoft: "#403622", warningBorder: "#917b46",
    info: "#a2ccf3", infoSoft: "#293b50", infoBorder: "#5d7c9c",
    headerBg: "rgba(30,43,67,0.96)", navBg: "rgba(30,43,67,0.97)",
    shadowCard: "0 3px 14px rgba(0,0,0,0.18)",
  },
};

// Compatibility names keep existing screens on the same semantic palette.
for (const theme of Object.values(themes)) {
  Object.assign(theme, {
    gold: theme.primary, goldDim: theme.primaryDark, goldBg: theme.primarySoft,
    btnBg: theme.primarySoft, borderGold: theme.primaryBorder,
    emerald: theme.success, purple: theme.info,
    headerGradient: theme.headerBg,
    shadowGold: theme.shadowCard, glowBlue: "none", sectionGlow: "none",
  });
}

export function getAppTheme(dark = false) {
  return dark ? themes.dark : themes.light;
}

export function getThemeVariables(theme) {
  return Object.fromEntries(Object.entries(theme).map(([key, value]) => [
    `--app-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`, value,
  ]));
}

const shared = {
  onPrimary: "#ffffff",
  primarySolid: "#08783e",
  primaryDark: "#092f4e",
  primaryGradient: "linear-gradient(125deg, #08783e 0%, #07623c 48%, #092f4e 100%)",
  accentSolid: "#123f60",
  successSolid: "#187047",
  dangerSolid: "#b42336",
  shadowCard: "0 3px 14px rgba(13,48,38,0.07)",
};

// TrustedOffices uses the same accessible green/navy identity at sign-in and in-app.
export const loginTheme = {
  pageBg: "linear-gradient(145deg, #e5f3eb 0%, #f7faf9 52%, #e9eff5 100%)",
  cardBg: "#ffffff",
  border: "#c8ddd2",
  surfaceMuted: "#f0f6f3",
  inputBg: "#f7faf8",
  text: "#092f4e",
  subText: "#4d645d",
  primary: "#08723b",
  primarySolid: "linear-gradient(125deg, #08783e 0%, #07623c 55%, #092f4e 100%)",
  onPrimary: "#ffffff",
  primaryBorder: "#8bbda0",
  primarySoft: "#e7f4ec",
  shadowCard: "0 18px 54px rgba(9,47,38,0.12)",
  danger: "#b42336",
  dangerSoft: "#fff0f1",
  success: "#187047",
  successSoft: "#eaf6ef",
};

export const themes = {
  light: {
    ...shared,
    bg: "#f4f8f6", cardBg: "#ffffff", cardGlass: "#ffffff", surfaceMuted: "#edf4f0",
    inputBg: "#f7faf8", text: "#102f46", subText: "#50665f",
    border: "#cedfd5", primary: "#08723b", primarySoft: "#e5f3e9", primaryBorder: "#92bda2",
    accent: "#173f60", accentSoft: "#eaf0f7", accentBorder: "#b6c9dc",
    bgGradient: "linear-gradient(160deg, #edf6f0 0%, #fbfcfc 48%, #edf2f7 100%)",
    cardGradient: "linear-gradient(145deg, #ffffff 0%, #f2f8f4 100%)",
    featureGradient: "linear-gradient(125deg, #e0f1e6 0%, #f4f8f6 55%, #e7eff6 100%)",
    success: "#187047", successSoft: "#eaf6ef", successBorder: "#a9d5ba",
    danger: "#b42336", dangerSoft: "#fff0f1", dangerBorder: "#edb3bc",
    warning: "#855600", warningSoft: "#fff5dc", warningBorder: "#e1c57a",
    info: "#245b91", infoSoft: "#edf4fb", infoBorder: "#b6cee5",
    headerBg: "rgba(255,255,255,0.96)", navBg: "rgba(255,255,255,0.97)",
    shadowCard: "0 4px 16px rgba(13,48,38,0.07)",
  },
  dark: {
    ...shared,
    bg: "#111f27", cardBg: "#1b2c35", cardGlass: "#1b2c35", surfaceMuted: "#263a42",
    inputBg: "#162830", text: "#edf7f1", subText: "#b5cabe",
    border: "#4c6860", primary: "#92dfb0", primarySoft: "#203f30", primaryBorder: "#598969",
    accent: "#b0cfe9", accentSoft: "#283d50", accentBorder: "#6d8eac",
    bgGradient: "linear-gradient(160deg, #142d24 0%, #111f27 55%, #1a2e40 100%)",
    cardGradient: "linear-gradient(145deg, #243b32 0%, #1b2c35 100%)",
    featureGradient: "linear-gradient(125deg, #214635 0%, #243a38 55%, #293b50 100%)",
    success: "#8ad9ac", successSoft: "#223d2f", successBorder: "#507c61",
    danger: "#ffabb5", dangerSoft: "#452a31", dangerBorder: "#9b636d",
    warning: "#efce83", warningSoft: "#403622", warningBorder: "#917b46",
    info: "#a2ccf3", infoSoft: "#293b50", infoBorder: "#5d7c9c",
    headerBg: "rgba(27,44,53,0.96)", navBg: "rgba(27,44,53,0.97)",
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

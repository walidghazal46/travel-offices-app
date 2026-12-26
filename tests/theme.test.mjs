import assert from "node:assert/strict";
import test from "node:test";
import { themes, getAppTheme, getThemeVariables, loginTheme } from "../src/theme.js";

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map((channel) => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

for (const [mode, theme] of Object.entries(themes)) {
  test(`${mode}: readable text and semantic status pairs`, () => {
    const pairs = [
      ["text", "bg"], ["text", "cardBg"], ["text", "inputBg"],
      ["subText", "bg"], ["subText", "cardBg"], ["subText", "inputBg"],
      ["primary", "primarySoft"], ["accent", "accentSoft"],
      ["success", "successSoft"], ["danger", "dangerSoft"],
      ["warning", "warningSoft"], ["info", "infoSoft"],
      ["onPrimary", "primarySolid"], ["onPrimary", "primaryDark"],
      ["onPrimary", "successSolid"], ["onPrimary", "dangerSolid"],
    ];
    for (const [foreground, background] of pairs) {
      const ratio = contrast(theme[foreground], theme[background]);
      assert.ok(ratio >= 4.5, `${foreground}/${background}: ${ratio.toFixed(2)}`);
    }
  });

  test(`${mode}: CSS variables and legacy aliases match the shared theme`, () => {
    const variables = getThemeVariables(theme);
    assert.equal(variables["--app-primary-solid"], theme.primarySolid);
    assert.equal(variables["--app-card-bg"], theme.cardBg);
    assert.equal(variables["--app-sub-text"], theme.subText);
    assert.equal(theme.gold, theme.primary);
    assert.equal(theme.goldBg, theme.primarySoft);
    assert.ok(theme.bgGradient.startsWith("linear-gradient("));
    assert.equal(Object.keys(variables).length, Object.keys(theme).length);
  });
}

for (const [mode, theme] of Object.entries(themes)) {
  test(`${mode}: gradient stops keep text readable`, () => {
    for (const [gradient, foreground] of [
      ["bgGradient", "text"], ["cardGradient", "subText"],
      ["featureGradient", "text"], ["primaryGradient", "onPrimary"],
    ]) {
      for (const stop of theme[gradient].match(/#[0-9a-f]{6}/g)) {
        assert.ok(contrast(theme[foreground], stop) >= 4.5, `${gradient}: ${stop}`);
      }
    }
  });
}

test("TrustedOffices sign-in uses readable green/navy branding on white", () => {
  assert.equal(loginTheme.cardBg, "#ffffff");
  assert.equal(loginTheme.primary, "#08723b");
  for (const key of ["text", "subText", "primary", "danger", "success"]) {
    assert.ok(contrast(loginTheme[key], loginTheme.cardBg) >= 4.5, key);
  }
  for (const stop of loginTheme.primarySolid.match(/#[0-9a-f]{6}/g)) {
    assert.ok(contrast(loginTheme.onPrimary, stop) >= 4.5);
  }
});

test("mode selection is explicit and independent of system appearance", () => {
  assert.equal(getAppTheme(), themes.light);
  assert.equal(getAppTheme(false), themes.light);
  assert.equal(getAppTheme(true), themes.dark);
});

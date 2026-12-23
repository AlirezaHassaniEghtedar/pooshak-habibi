import { readFileSync } from "node:fs";
import { test, expect } from "vitest";
const css = readFileSync("src/styles/tokens.css", "utf8");
function luminance(token: string):number {
  const alias=css.match(new RegExp("--"+token+":\\s*var\\(--([\\w-]+)\\)"))?.[1];
  if(alias) return luminance(alias);
  const hex = css.match(
    new RegExp("--" + token + ":\\s*#([a-f0-9]+)", "i"),
  )![1];
  const full = hex.length === 3 ? [...hex].map((x) => x + x).join("") : hex;
  return [0.2126, 0.7152, 0.0722].reduce((sum, w, i) => {
    const c = parseInt(full.slice(i * 2, i * 2 + 2), 16) / 255;
    return sum + w * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  }, 0);
}
test("text and focus contrast on store surfaces", () => {
  for (const [a, b] of [
    ["neutral-900", "neutral-50"],
    ["primary","on-primary"],
    ["on-primary-container","primary-container"],
    ["on-surface","surface-container-highest"],
    ["on-surface-variant","surface-container"],
    ["error","on-error"],
    ["focus","surface-container-low"],["primary","surface"],
    ["neutral-900", "sand"],
    ["neutral-600", "neutral-100"],
    ["olive-700", "white"],
    ["olive-700", "sand"],
    ["error", "ivory"],
    ["info", "ivory"],
    ["warning", "ivory"],
    ["success", "ivory"],
  ]) {
    const ratio = (luminance(b) + 0.05) / (luminance(a) + 0.05);
    expect(ratio, a + " / " + b).toBeGreaterThanOrEqual(4.5);
  }
});

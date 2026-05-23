export type ColorScheme = "dark" | "light";

const darkPrimitives = {
  bg100: "#111113", // deepest background
  bg200: "#1C1C1E", // card / sheet background
  border100: "rgba(255,255,255,0.07)", // subtlest border
  border200: "rgba(255,255,255,0.08)", // standard border
  border300: "rgba(255,255,255,0.12)", // stronger border
  border400: "rgba(255,255,255,0.25)", // prominent border
  text100: "#F3F4F6", // primary text
  text200: "#D1D5DB", // secondary text
  text300: "#9CA3AF", // muted text
  text400: "#6B7280", // faintest text
  overlay100: "rgba(255,255,255,0.05)", // subtle surface
  overlay200: "rgba(255,255,255,0.06)",
  overlay300: "rgba(255,255,255,0.07)",
  overlayDark: "rgba(0,0,0,0.6)",
  accent: "#4F46E5",
  accentMuted: "rgba(79,70,229,0.15)",
  accentBorder: "rgba(79,70,229,0.3)",
  accentText: "#818CF8",
  white: "#FFFFFF",
};

const lightPrimitives = {
  bg100: "#F9FAFB",
  bg200: "#FFFFFF",
  border100: "rgba(0,0,0,0.07)",
  border200: "rgba(0,0,0,0.08)",
  border300: "rgba(0,0,0,0.1)",
  border400: "rgba(0,0,0,0.2)",
  text100: "#111827",
  text200: "#374151",
  text300: "#6B7280",
  text400: "#9CA3AF",
  overlay100: "rgba(0,0,0,0.03)",
  overlay200: "rgba(0,0,0,0.04)",
  overlay300: "rgba(0,0,0,0.05)",
  overlayDark: "rgba(0,0,0,0.4)",
  accent: "#4F46E5",
  accentMuted: "rgba(79,70,229,0.08)",
  accentBorder: "rgba(79,70,229,0.2)",
  accentText: "#4F46E5",
  white: "#FFFFFF",
};

const buildTheme = (p: typeof darkPrimitives) => ({
  // Backgrounds
  safeArea: p.bg100,
  sheet: p.bg200,
  cardBg: p.bg200,
  inputBg: p.bg200,
  rowBg: p.overlay100,
  chipBg: p.overlay100,
  dayPillBg: p.overlay300,
  cancelBtnBg: p.overlay200,
  closeBtnBg: p.overlay300,

  // Borders
  sheetBorder: p.border200,
  cardBorder: p.border200,
  chipBorder: p.border200,
  rowBorder: p.border200,
  inputBorder: p.border200,
  dayPillBorder: p.border300,
  filterPillBorder: p.border300,
  cancelBorder: p.border300,
  checkboxBorder: p.border400,
  divider: p.border100,

  // Text
  title: p.text100,
  modalTitle: p.text100,
  todoText: p.text100,
  timeBadgeText: p.text100,
  text: p.text100,
  label: p.text200,
  dayPillText: p.text200,
  greeting: p.text300,
  sectionLabel: p.text300,
  filterPillText: p.text300,
  chipText: p.text300,
  chipIcon: p.text300,
  cancelText: p.text300,
  placeholder: p.text400,
  todoTextDone: p.text400,
  disabledText: p.text400,
  placeholderFocused: p.text300,
  disabledPlaceholder: p.text400,

  // Accent
  accent: p.accent,
  addBtn: p.accent,
  addText: p.white,
  repeatBadgeBg: p.accentMuted,
  repeatBadgeBorder: p.accentBorder,
  repeatBadgeText: p.accentText,

  // Misc
  handle: p.border400,
  overlay: p.overlayDark,
});

export const theme = {
  dark: buildTheme(darkPrimitives),
  light: buildTheme(lightPrimitives),
} satisfies Record<ColorScheme, object>;

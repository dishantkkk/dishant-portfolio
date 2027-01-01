const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: c("bg"), surface: c("surface"), ink: c("ink"), muted: c("muted"), line: c("line"), accent: c("accent"), "on-accent": c("on-accent"), signal: c("signal"), good: c("good"), bad: c("bad"), duck: c("duck") },
      fontFamily: { sans: ["var(--font-sora)", "system-ui", "sans-serif"], mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"] },
    },
  },
  plugins: [],
};

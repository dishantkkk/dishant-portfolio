const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { bg: c("bg"), surface: c("surface"), ink: c("ink"), muted: c("muted"), line: c("line"), accent: c("accent"), signal: c("signal") },
      fontFamily: { sans: ["Sora", "system-ui", "-apple-system", "Segoe UI", "sans-serif"], mono: ["JetBrains Mono", "ui-monospace", "Menlo", "Consolas", "monospace"] },
      keyframes: { marquee: { to: { transform: "translateX(-50%)" } }, blink: { "50%": { opacity: 0 } } },
      animation: { marquee: "marquee 40s linear infinite", blink: "blink 1s steps(1) infinite" },
    },
  },
  plugins: [],
};

const defaultTheme = require("tailwindcss/defaultTheme");
const colors = require("tailwindcss/colors");
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        'bt-bold': ["var(--font-bt-bold)", ...defaultTheme.fontFamily.sans],
        'bt-headline': ["var(--font-bt-headline)", ...defaultTheme.fontFamily.sans],
        'bt-regular': ["var(--font-bt-regular)", ...defaultTheme.fontFamily.sans],
        'mont-extrabold-italic': ["var(--font-mont-extrabold-italic)", ...defaultTheme.fontFamily.sans],
        'mont-regular': ["var(--font-mont-regular)", ...defaultTheme.fontFamily.sans],
        'wingding': ["var(--font-wingding)", "cursive"],
      },
    },
  },
  plugins: [
    addVariablesForColors,
  ],
};

// This plugin adds each Tailwind color as a global CSS variable, e.g. var(--gray-200).
function addVariablesForColors({ addBase, theme }) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

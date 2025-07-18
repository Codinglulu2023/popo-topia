module.exports = {
  i18n: {
    defaultLocale: "zh_tw",
    locales: ["en", "zh_tw", "zh_cn"],
  },
  defaultNS: "index",
  localePath: "./public/static/locales",
  reloadOnPrerender: process.env.NODE_ENV === "development",
  serializeConfig: false,
  debug: false, // Set to false to disable debug logs
  use: [],
  fallbackLng: "zh_tw",
  react: {
    useSuspense: false,
  },
  interpolation: {
    escapeValue: false,
  },
  load: "currentOnly",
};
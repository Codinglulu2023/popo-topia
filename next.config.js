/** @type {import('next').NextConfig} */
const { i18n } = require("./next-i18next.config");
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});
// Import dayjs to replace moment
const dayjs = require("dayjs");

const nextConfig = {
  reactStrictMode: false,
  i18n,
  // Simplified transpilePackages list with only essential packages
  transpilePackages: [
    "antd",
    "@ant-design/icons",
    "@ant-design/icons-svg",
    "rc-util",
    "rc-pagination",
    "rc-picker",
    "@rc-component/trigger",
    "@ant-design/cssinjs",
  ],
  webpack: (config, { isServer }) => {
    config.resolve.modules.push(process.cwd());

    // Support for ES modules
    config.resolve.extensionAlias = {
      ".js": [".js", ".ts", ".tsx"],
    };

    return config;
  },
  publicRuntimeConfig: {
    GOOGLE_ANALYTICS_ID: process.env.GOOGLE_ANALYTICS_ID || "",
    isProd: process.env.NODE_ENV === "production",
    API_DATA_URL: process.env.API_DATA_URL || "https://maplestory.io",
  },
  experimental: {
    esmExternals: "loose",
    optimizeCss: true,
    scrollRestoration: true,
  },
  // Performance optimization
  compiler: {
    // Remove console logs in both production and development
    removeConsole: {
      exclude: ["error", "warn"],
    },
  },
  images: {
    domains: ["maplestory.io"],
    unoptimized: process.env.NODE_ENV !== "production",
    minimumCacheTTL: 60,
  },
  // Optimize build output
  output: "standalone",
  poweredByHeader: false,
  generateEtags: true,
  compress: true,
  // Optimize page loading
  pageExtensions: ["js", "jsx", "ts", "tsx"],
  optimizeFonts: true,
  swcMinify: true,
};

module.exports = withBundleAnalyzer(nextConfig);

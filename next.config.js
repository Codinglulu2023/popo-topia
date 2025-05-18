/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig = {
  reactStrictMode: false,
  i18n,
  transpilePackages: [
    'antd',
    '@ant-design/icons',
    '@ant-design/icons-svg',
    'rc-util',
    'rc-pagination',
    'rc-picker',
    'rc-notification',
    'rc-tooltip',
    'rc-input',
    'rc-field-form',
    '@rc-component/trigger',
    '@babel/runtime',
    'rc-tree',
    'rc-table',
    'rc-virtual-list',
    '@rc-component/context',
    '@babel/runtime-corejs3',
    '@ant-design/cssinjs',
    '@ctrl/tinycolor',
    '@rc-component/mini-decimal',
    'scroll-into-view-if-needed',
    '@ant-design/colors',
    'rc-select',
    'rc-motion',
    'rc-overflow',
    'rc-resize-observer',
    '@rc-component/tour',
    'compute-scroll-into-view'
  ],
  webpack: (config, { isServer }) => {
    config.resolve.modules.push(process.cwd())
    
    // 添加对 ES 模块的支持
    config.resolve.extensionAlias = {
      '.js': ['.js', '.ts', '.tsx']
    }
    
    return config
  },
  publicRuntimeConfig: {
    GOOGLE_ANALYTICS_ID: process.env.GOOGLE_ANALYTICS_ID || '',
    isProd: process.env.NODE_ENV === 'production',
    API_DATA_URL: process.env.API_DATA_URL || 'https://maplestory.io'
  },
  experimental: {
    esmExternals: 'loose',
    optimizeCss: true,
    scrollRestoration: true,
  },
  // 添加性能优化配置
  compiler: {
    // 只在生产环境移除 console
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  images: {
    domains: ['maplestory.io'],
    unoptimized: process.env.NODE_ENV !== 'production',
    minimumCacheTTL: 60,
  },
  // 优化构建输出
  output: 'standalone',
  poweredByHeader: false,
  generateEtags: true,
  compress: true,
  // 优化页面加载
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  optimizeFonts: true,
  swcMinify: true
}

module.exports = withBundleAnalyzer(nextConfig)

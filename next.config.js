const path = require('path')
const config = require('./config')
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development'
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['antd'],
  compiler: {
    styledComponents: true,
  },
  publicRuntimeConfig: {
    ...config,
    GOOGLE_ANALYTICS_ID: process.env.GOOGLE_ANALYTICS_ID || '',
  },
}

module.exports = withPWA(nextConfig)
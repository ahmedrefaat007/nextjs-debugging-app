// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});
const { withSentryConfig } = require("@sentry/nextjs");

const nextConfig = {
  reactStrictMode: true,
};

module.exports = withSentryConfig(
  withBundleAnalyzer(nextConfig),
  // Sentry options:
  {
    // Upload source maps during build if SENTRY_* envs are set
    silent: true
  },
  {
    // Additional Next.js build opts Sentry can tweak
  }
);

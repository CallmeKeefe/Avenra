// Next.js configuration for Avenra
// ESLint is disabled during builds since @next/eslint-plugin-nextjs is not installed.
// TypeScript provides sufficient type checking via tsc --noEmit.
// See: https://nextjs.org/docs/15/api-reference/config/next-config-js

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  eslint: {
    // Disable ESLint during production builds
    // TypeScript type checking (tsc --noEmit) provides type safety
    ignoreDuringBuilds: true,
  },
  // Output as standalone for Cloud Run / Firebase Serverless Adapter compatibility
  output: 'standalone',
  // Baseline response headers. The v0 preview strips framing/CSP headers so the
  // app can render in an iframe; these apply to deployments.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Live learning previews capture locally; keep every powerful feature
          // limited to this origin and everything unused switched off.
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), display-capture=(self), geolocation=()' },
        ],
      },
    ]
  },
}

module.exports = nextConfig;
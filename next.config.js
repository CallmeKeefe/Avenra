// Next.js configuration for Avenra
// ESLint is disabled during builds since @next/eslint-plugin-nextjs is not installed.
// TypeScript provides sufficient type checking via tsc --noEmit.
// See: https://nextjs.org/docs/15/api-reference/config/next-config-js

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disable ESLint during production builds
    // TypeScript type checking (tsc --noEmit) provides type safety
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
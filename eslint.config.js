// ESLint configuration for Next.js 15
// Note: ESLint is disabled during production builds (see next.config.js)
// TypeScript provides type checking via tsc --noEmit
// To enable ESLint, install: @next/eslint-plugin-nextjs @typescript-eslint/eslint-plugin @typescript-eslint/parser

module.exports = [
  {
    ignores: [
      '.next',
      'node_modules',
      'public',
    ],
  },
];
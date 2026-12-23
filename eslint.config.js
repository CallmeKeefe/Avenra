// ESLint 9 flat config.
// This lightweight setup lints JavaScript configuration files.
// TypeScript/TSX correctness is checked separately with tsc --noEmit;
// full TypeScript-aware ESLint rules can be added with an approved parser/plugin.
module.exports = [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'public/**',
      '**/*.ts',
      '**/*.tsx',
      '**/*.json',
    ],
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        module: 'readonly',
        require: 'readonly',
        __dirname: 'readonly',
        process: 'readonly',
      },
    },
    rules: {
      'eqeqeq': ['error', 'always'],
      'no-duplicate-imports': 'error',
      'no-undef': 'error',
      'no-unreachable': 'error',
      'no-unused-vars': ['error', { args: 'none', varsIgnorePattern: '^_' }],
    },
  },
];

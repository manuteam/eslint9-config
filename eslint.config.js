// ESLint 9 Flat Config for MANUTEAM projects
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  
  {
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    ignores: [
      'node_modules/',
      'dist/',
      'build/',
      'coverage/',
      '.git/',
      '*.min.js'
    ],
    
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021
      }
    },

    rules: {
      'semi': ['error', 'always'],
      'quotes': ['error', 'single', { allowTemplateLiterals: true }],
      'indent': ['error', 2, { SwitchCase: 1 }],
      'no-trailing-spaces': 'error',
      'eol-last': ['error', 'always'],
      'comma-dangle': ['error', 'never'],
      'object-curly-spacing': ['error', 'always'],
      'array-bracket-spacing': ['error', 'always'],
      'no-undef': 'error',
      'no-unused-vars': ['warn', { 
        vars: 'all', 
        args: 'after-used', 
        ignoreRestSiblings: true 
      }],
      'no-redeclare': 'error',
      'no-dupe-keys': 'error',
      'no-unreachable': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-fallthrough': 'error',
      'no-cond-assign': ['error', 'except-parens'],
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'multi-line'],
      'no-console': 'warn',
      'prefer-const': 'warn',
      'no-var': 'warn',
      'prefer-arrow-callback': 'warn'
    }
  }
];

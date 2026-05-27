import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),

  {
    files: ['**/*.{ts,tsx,js,jsx}'],

    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    languageOptions: {
      globals: globals.browser,
    },

    rules: {
      // allow temporary unused vars while learning
      '@typescript-eslint/no-unused-vars': 'off',
      'no-unused-vars': 'off',

      // allow explicit any
      '@typescript-eslint/no-explicit-any': 'off',

      // calmer console behavior
      'no-console': 'off',

      // don't force component export patterns
      'react-refresh/only-export-components': 'off',
    },
  },
])
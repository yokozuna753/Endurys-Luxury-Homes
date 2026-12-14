import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Core ESLint does not count <Navbar /> or <motion.img> as a use of the import.
const jsxUsesVariables = {
  create(context) {
    return {
      JSXOpeningElement(node) {
        const isHtmlTag = node.name.type === 'JSXIdentifier' && /^[a-z]/.test(node.name.name)
        if (isHtmlTag) return

        let tagName = node.name
        while (tagName.type === 'JSXMemberExpression') tagName = tagName.object
        context.sourceCode.markVariableAsUsed(tagName.name, node)
      },
    }
  },
}

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    plugins: {
      local: { rules: { 'jsx-uses-variables': jsxUsesVariables } },
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'local/jsx-uses-variables': 'error',
    },
  },
])

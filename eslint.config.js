import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import boundaries from 'eslint-plugin-boundaries'
import importPlugin from 'eslint-plugin-import'

export default [
  { ignores: ['dist'] },

  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
      },
    },

    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      boundaries,
      import: importPlugin,
    },

    settings: {
      react: { version: 'detect' },

      // чтобы import-плагин понимал "@/..."
      'import/resolver': {
        alias: {
          map: [['@', './src']],
          extensions: ['.js', '.jsx'],
        },
      },

      'boundaries/elements': [
        { type: 'shared', pattern: 'src/shared/*' },
        { type: 'entities', pattern: 'src/entities/*' },
        { type: 'features', pattern: 'src/features/*' },
        { type: 'widgets', pattern: 'src/widgets/*' },
        { type: 'pages', pattern: 'src/pages/*' },
        { type: 'app', pattern: 'src/app/*' },
      ],
    },

    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,

      // неиспользуемые переменные/импорты/функции/аргументы
      'no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: true,

          // если аргумент/переменная начинается с "_" — считаем, что это намеренно не используется
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // чтобы JSX-компоненты (Swiper, Stack, etc) не считались "unused"
      'react/jsx-uses-vars': 'error',

      // React 17+ / Vite: React не обязан быть в scope
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',

      // JS-проектах без PropTypes это шум
      'react/prop-types': 'off',

      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // FSD: импорт только "вниз" (shared <- entities <- features <- widgets <- pages <- app)
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'shared', allow: ['shared'] },
            { from: 'entities', allow: ['shared', 'entities'] },
            { from: 'features', allow: ['shared', 'entities', 'features'] },
            { from: 'widgets', allow: ['shared', 'entities', 'features', 'widgets'] },
            { from: 'pages', allow: ['shared', 'entities', 'features', 'widgets', 'pages'] },
            { from: 'app', allow: ['shared', 'entities', 'features', 'widgets', 'pages', 'app'] },
          ],
        },
      ],

      // Public API only: запрещаем deep-imports по "@/layer/slice/**"
      // Разрешаем только "@/layer/slice" (то есть через index.js)
      // + временно разрешаем "@/entities/*/api/**" (если у тебя api лежит глубже)
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            '@/app/*/**',
            '@/pages/*/**',
            '@/widgets/*/**',
            '@/features/*/**',
            '@/entities/*/**',

            // shared можно импортировать глубоко (не ограничиваем)

            // ✅ исключение: разрешаем api внутри entities (если нужно)
            '!@/entities/*/api/**',
          ],
        },
      ],

      // чтобы сразу видеть проблемы с алиасом/резолвом импортов
      'import/no-unresolved': 'error',
    },
  },
]
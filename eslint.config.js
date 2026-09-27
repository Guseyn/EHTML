export default [

  {
    // Vendored third-party libraries. These are kept byte-identical to their
    // upstream releases so they stay diffable and can be re-vendored on a
    // version bump, so they are not reformatted to this project's style.
    // Everything we write by hand — including the extension glue in
    // src/showdown/extensions/*.js — is still linted.
    ignores: [
      'src/showdown/showdown.js',
      'src/showdown/extensions/katex/katex.js',
      'src/showdown/extensions/katex/asciimath-to-tex.js',
      'src/showdown/extensions/highlight/core.js',
      'src/showdown/extensions/highlight/languages/**',
      'src/third-party/custom-elements-polyfill.js'
    ]
  },

  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly"
      }
    },

    rules: {
      // Semicolons required
      "semi": ["error", "never"],

      // 2 space indentation
      "indent": ["error", 2],

      // Clean JS basics
      "no-unused-vars": "off",
      "no-undef": "off",

      // Style: double quotes
      "quotes": ["error", "single"],

      // No trailing commas
      "comma-dangle": ["error", "never"],

      // These two are switched on so that the `eslint-disable-next-line`
      // comments already in the source refer to enabled rules. ESLint 9 reports
      // a disable directive for a rule that is off as *unused*, and `--fix`
      // then deletes the comment — which silently stripped them on every
      // `npm run lint`. EHTML builds its ${...} expressions with `new Function`
      // on purpose, so each of those sites keeps an explicit opt-out.
      "no-new-func": "error",
      "no-useless-escape": "error",

      "no-multi-spaces": "error"
    }
  }

]

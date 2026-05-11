module.exports = [
  {
    ignores: [
      "refs/**",
      ".vercel/**"
    ]
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        URLSearchParams: "readonly",
        URL: "readonly",
        Blob: "readonly",
        navigator: "readonly",
        location: "readonly",
        history: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        setInterval: "readonly",
        clearInterval: "readonly",
        AudioContext: "readonly",
        webkitAudioContext: "readonly"
      }
    },
    linterOptions: {
      reportUnusedDisableDirectives: "warn"
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["warn", { "args": "none", "ignoreRestSiblings": true }],
      "no-redeclare": "error",
      "no-unreachable": "error",
      "no-duplicate-case": "error",
      "curly": ["warn", "all"],
      "eqeqeq": ["warn", "always"],
      "no-var": "warn",
      "prefer-const": "warn"
    }
  }
];

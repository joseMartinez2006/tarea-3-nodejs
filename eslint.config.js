const js = require('@eslint/js');

module.exports = [
  {
    files: ['**/*.js'],
    ignores: ['node_modules/**', 'logs/**'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'commonjs',
      globals: {
        process: 'readonly',
        require: 'readonly',
        module: 'readonly',
        __dirname: 'readonly',
        describe: 'readonly',
        beforeEach: 'readonly',
        test: 'readonly',
        expect: 'readonly'
      }
    },
    rules: {
      ...js.configs.recommended.rules
    }
  }
];
import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', '.netlify/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];

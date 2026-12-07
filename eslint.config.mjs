import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';

const eslintConfig = [
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts', 'public/**'] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  prettier,
  {
    rules: {
      // A few data-mapping spots use `any` deliberately; keep it a warning, not a build-breaker.
      '@typescript-eslint/no-explicit-any': 'warn',
      // React 16's new hooks rules flag existing, working animation and prop-sync
      // patterns (scroll-driven refs, initialising state from props in an effect).
      // Surface them as warnings rather than block the build.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
    },
  },
];

export default eslintConfig;

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';

export default tseslint.config(
  // Never lint build output or generated dirs.
  { ignores: ['dist/', '.astro/', 'node_modules/', '.reads-src/'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,

  // Sample scripts shipped alongside the articles. These are not part of the
  // site build: `thai-digits.mjs` is a Node script, and `team-demo.workflow.js`
  // is written for an agent-workflow runtime that injects `phase`, `agent` and
  // `log` into scope. Declare what each one is handed so `no-undef` stops
  // reporting a runtime it cannot see.
  {
    files: ['docs/samples/**/*.{js,mjs}'],
    languageOptions: {
      globals: {
        console: 'readonly',
        process: 'readonly',
        agent: 'readonly',
        phase: 'readonly',
        log: 'readonly',
      },
    },
  },

  // Maintenance scripts for the /cp/ pages (see scripts/README.md). These are plain
  // Node programs run by hand, never bundled into the site, so hand them the Node
  // globals they use rather than letting `no-undef` report a runtime it cannot see.
  {
    files: ['scripts/**/*.{js,mjs}'],
    languageOptions: {
      globals: {
        console: 'readonly',
        process: 'readonly',
      },
    },
  },

  // Project-wide rule tweaks.
  {
    rules: {
      // Allow intentional `_`-prefixed unused args/vars (e.g. ignored callback params).
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
);
